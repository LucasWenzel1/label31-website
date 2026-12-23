import { termine as startTermine, type Termin } from "../src/inhalte/termine";
import type { Foto } from "../src/vorlagen/fotos";
import { ende } from "../src/inhalte/zeit";
import type { Env } from "./umgebung";

/** Hochgeladene Fotos beginnen mit "u-" und liegen im KV, alle anderen kommen aus dem Repo. */
export interface FotoEintrag { id: string; alt: string }
export interface Inhalt { stand: number; termine: Termin[]; fotos: FotoEintrag[] }

const repoFotos = async (env: Env): Promise<Foto[]> =>
  (await env.ASSETS.fetch("https://assets.local/fotos.json")).json();

type Zeile = { json: string; stand: number };
const liesZeile = (env: Env) => env.DB.prepare("SELECT json, stand FROM inhalt WHERE id = 1").first<Zeile>();

/**
 * Termine und Fotoliste für Besucher, zwischengespeichert im jeweiligen Cloudflare-Rechenzentrum:
 * bis 1 Minute direkt, bis 10 Minuten sofort und im Hintergrund aufgefrischt, danach neu aus der Datenbank.
 * Fällt die Datenbank aus, zählt der letzte bekannte Stand.
 */
export async function schnelleZeile(request: Request, env: Env, ctx: ExecutionContext): Promise<Zeile | null> {
  const schluessel = merker(request);
  const treffer = await caches.default.match(schluessel);
  const alt = treffer && (await treffer.json<{ zeit: number; zeile: Zeile | null }>());
  const frisch = async () => {
    const zeile = await liesZeile(env);
    ctx.waitUntil(caches.default.put(schluessel, Response.json({ zeit: Date.now(), zeile }, { headers: { "Cache-Control": "public, max-age=86400" } })));
    return zeile;
  };
  if (!alt) return frisch();
  const alter = Date.now() - alt.zeit;
  if (alter > 600_000) return frisch().catch(() => alt.zeile);
  if (alter > 60_000) ctx.waitUntil(frisch().catch(() => null));
  return alt.zeile;
}
const merker = (request: Request) => new URL("/api/zwischenspeicher/inhalt", request.url).href;
export const vergissInhalt = (request: Request) => caches.default.delete(merker(request));

/** Ohne "vorhanden" kommt der Inhalt immer direkt aus der Datenbank. */
export async function ladeInhalt(env: Env, vorhanden?: Zeile | null): Promise<Inhalt & { bilder: Foto[] }> {
  const [zeile, repo] = await Promise.all([
    vorhanden === undefined ? liesZeile(env) : vorhanden,
    repoFotos(env),
  ]);
  const inhalt: Inhalt = zeile
    ? { ...(JSON.parse(zeile.json) as Omit<Inhalt, "stand">), stand: zeile.stand }
    : { stand: 0, termine: startTermine, fotos: repo.map(({ id, alt }) => ({ id, alt })) };
  const bilder = inhalt.fotos.flatMap(({ id, alt }) => {
    if (id.startsWith("u-")) return [{ id, alt, gross: `/foto/${id}/gross`, mittel: `/foto/${id}/mittel`, kachel: `/foto/${id}/kachel` }];
    const f = repo.find((r) => r.id === id);
    return f ? [{ ...f, alt }] : [];
  });
  return { ...inhalt, bilder };
}

/** Speichert nur, wenn seit dem Laden niemand anders gespeichert hat. Gibt den neuen Stand zurück oder null. */
export async function speichereInhalt(env: Env, neu: Inhalt): Promise<number | null> {
  const json = JSON.stringify({ termine: neu.termine, fotos: neu.fotos });
  const stand = Math.max(Date.now(), neu.stand + 1);
  const { meta } = neu.stand === 0
    ? await env.DB.prepare("INSERT OR IGNORE INTO inhalt (id, json, stand) VALUES (1, ?, ?)").bind(json, stand).run()
    : await env.DB.prepare("UPDATE inhalt SET json = ?, stand = ? WHERE id = 1 AND stand = ?").bind(json, stand, neu.stand).run();
  return meta.changes ? stand : null;
}

const hochgeladen = (i: Pick<Inhalt, "termine" | "fotos">) =>
  [...i.fotos.map((f) => f.id), ...i.termine.map((t) => t.bild ?? "")].filter((id) => id.startsWith("u-"));

/** Löscht hochgeladene Bilder, die nach einer Änderung nirgends mehr vorkommen. */
export async function loescheUnbenutzte(env: Env, vorher: Pick<Inhalt, "termine" | "fotos">, nachher: Pick<Inhalt, "termine" | "fotos">) {
  const noch = new Set(hochgeladen(nachher));
  const weg = hochgeladen(vorher).filter((id) => !noch.has(id));
  await Promise.all(weg.flatMap((id) => GROESSEN.map((g) => env.FOTOS.delete(`${id}/${g}`))));
}

export const BEHALTEN = 30 * 864e5;
export const ohneAlte = (termine: Termin[], jetzt = Date.now()) => termine.filter((t) => ende(t.datum).getTime() + BEHALTEN > jetzt);

export async function raeumeAlteTermine(env: Env): Promise<void> {
  const zeile = await liesZeile(env);
  if (!zeile) return;
  const vorher = JSON.parse(zeile.json) as Omit<Inhalt, "stand">;
  const nachher = { ...vorher, termine: ohneAlte(vorher.termine) };
  if (nachher.termine.length === vorher.termine.length) return;
  // Speichert gerade jemand, bleibt alles, wie es ist. Morgen ist der nächste Versuch.
  if (await speichereInhalt(env, { ...nachher, stand: zeile.stand })) await loescheUnbenutzte(env, vorher, nachher);
}

export const GROESSEN = ["gross", "mittel", "kachel"] as const;

export async function liefereFoto(pfad: string, env: Env): Promise<Response> {
  const treffer = /^\/foto\/(u-[a-z0-9]{16})\/(gross|mittel|kachel)$/.exec(pfad);
  const daten = treffer && (await env.FOTOS.get(`${treffer[1]}/${treffer[2]}`, { type: "stream", cacheTtl: 86400 }));
  if (!daten) return new Response("Nicht gefunden", { status: 404 });
  return new Response(daten, {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
  });
}

/** Prüft Eingaben aus dem Pflegebereich. Gibt eine lesbare Fehlermeldung zurück oder den sauberen Inhalt. */
export function pruefe(roh: unknown): Inhalt | string {
  const r = roh as Partial<Inhalt> | null;
  if (!r || typeof r.stand !== "number" || !Array.isArray(r.termine) || !Array.isArray(r.fotos)) return "Die Daten sind unvollständig. Lade die Seite neu.";
  if (r.termine.length > 50 || r.fotos.length > 60) return "Höchstens 50 Termine und 60 Fotos.";
  const text = (w: unknown, max: number) => (typeof w === "string" ? w.trim().slice(0, max) : "");
  const termine: Termin[] = [];
  for (const t of r.termine as Partial<Termin>[]) {
    const name = text(t.name, 80);
    if (!name) return "Bei einem Termin fehlt der Name.";
    const gross = (Array.isArray(t.gross) ? t.gross : []).map((z) => text(z, 14)).filter(Boolean).slice(0, 3);
    const datum = text(t.datum, 10);
    if (!/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(datum)) return `${name}: Das Datum fehlt.`;
    const einlass = text(t.einlass, 5);
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(einlass)) return `${name}: Die Uhrzeit fehlt.`;
    const tickets = text(t.tickets, 500);
    if (tickets && !/^https:\/\/[^\s"<>]+$/.test(tickets)) return `${name}: Der Ticket-Link muss mit https:// beginnen.`;
    const lineup = (Array.isArray(t.lineup) ? t.lineup : []).map((n) => text(n, 60)).filter(Boolean).slice(0, 60);
    const farben = (Array.isArray(t.farben) ? t.farben : []).map((f) => text(f, 7));
    if (farben.length !== 2 || !farben.every((f) => /^#[0-9a-f]{6}$/i.test(f))) return `${name}: Bitte zwei Farben wählen.`;
    termine.push({
      name, datum, einlass,
      gross: gross.length ? gross : undefined,
      bild: /^u-[a-z0-9]{16}$/.test(text(t.bild, 20)) ? text(t.bild, 20) : undefined,
      tickets: tickets || undefined,
      ort: text(t.ort, 80) || "Darmstadt",
      info: text(t.info, 200),
      adresse: text(t.adresse, 120) || undefined,
      details: text(t.details, 1500) || undefined,
      lineup: lineup.length ? lineup : undefined,
      frei: t.frei === true || undefined,
      zusatz: text(t.zusatz, 20) || undefined,
      ausverkauft: t.ausverkauft === true || undefined,
      farben: farben as [string, string],
    });
  }
  const fotos: FotoEintrag[] = [];
  for (const f of r.fotos as Partial<FotoEintrag>[]) {
    const id = text(f.id, 60);
    if (!/^[a-z0-9-]+$/.test(id) || fotos.some((x) => x.id === id)) return "Ein Foto konnte nicht zugeordnet werden. Lade die Seite neu.";
    fotos.push({ id, alt: text(f.alt, 160) || "Foto von einer LABEL.31-Party" });
  }
  return { stand: r.stand, termine, fotos };
}
