import { kontakt } from "../src/inhalte/kontakt";
import { GROESSEN, ladeInhalt, pruefe, speichereInhalt } from "./inhalt";
import { antwort, gleicheHerkunft, type Env } from "./umgebung";

const COOKIE = "__Host-l31";
const MINUTE = 60_000;
const SITZUNG = 30 * 24 * 60 * MINUTE;

/** Anmeldung ohne Passwort: Ein Code geht an das LABEL.31-Postfach. Wer es lesen kann, darf pflegen. */
export async function verwaltung(request: Request, env: Env, pfad: string): Promise<Response> {
  const art = `${request.method} ${pfad}`;
  if (request.method !== "GET" && !gleicheHerkunft(request)) return antwort({ fehler: "Nicht erlaubt." }, 403);

  if (art === "POST /api/admin/code") return schickeCode(request, env);
  if (art === "POST /api/admin/anmelden") return anmelden(request, env);

  const sitzung = cookie(request);
  if (!sitzung || !(await gueltig(env, sitzung, "sitzung"))) return antwort({ fehler: "Bitte anmelden." }, 401);

  if (art === "GET /api/admin/inhalt") return antwort(await ladeInhalt(env));
  if (art === "PUT /api/admin/inhalt") return speichern(request, env);
  if (art === "POST /api/admin/foto") return hochladen(request, env);
  if (art === "POST /api/admin/abmelden") {
    await env.DB.prepare("DELETE FROM zugang WHERE hash = ?").bind(await hash(sitzung)).run();
    return antwort({ ok: true }, 200, { "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict` });
  }
  return antwort({ fehler: "Nicht gefunden." }, 404);
}

async function schickeCode(request: Request, env: Env): Promise<Response> {
  if (!(await darf(request, env, "code"))) return antwort({ fehler: "Zu viele Versuche. Warte eine Minute." }, 429);
  const jetzt = Date.now();
  await env.DB.prepare("DELETE FROM zugang WHERE bis < ?").bind(jetzt).run();
  // Höchstens 5 offene Codes, damit niemand das Postfach flutet.
  const offen = await env.DB.prepare("SELECT COUNT(*) AS n FROM zugang WHERE art = 'code'").first<{ n: number }>();
  if ((offen?.n ?? 0) >= 5) return antwort({ fehler: "Es sind schon mehrere Codes unterwegs. Schau ins Postfach oder warte 10 Minuten." }, 429);

  const code = zufall(8, "abcdefghjkmnpqrstuvwxyz23456789");
  await env.DB.prepare("INSERT INTO zugang (hash, art, bis) VALUES (?, 'code', ?)").bind(await hash(code), jetzt + 10 * MINUTE).run();
  try {
    await env.EMAIL.send({
      to: kontakt.mail,
      from: { email: kontakt.absender, name: "LABEL.31 Website" },
      subject: `Dein Code: ${code.slice(0, 4)} ${code.slice(4)}`,
      text: `Mit diesem Code kommst du in den Pflegebereich der Website:\n\n${code.slice(0, 4)} ${code.slice(4)}\n\nEr gilt 10 Minuten. Wenn du ihn nicht angefordert hast, ignoriere diese Mail.`,
    });
  } catch (fehler) {
    console.error("Code-Mail fehlgeschlagen", fehler);
    await env.DB.prepare("DELETE FROM zugang WHERE hash = ?").bind(await hash(code)).run();
    return antwort({ fehler: "Die Mail konnte nicht verschickt werden. Ist die Adresse bei Cloudflare bestätigt?" }, 502);
  }
  return antwort({ ok: true });
}

async function anmelden(request: Request, env: Env): Promise<Response> {
  if (!(await darf(request, env, "anmelden"))) return antwort({ fehler: "Zu viele Versuche. Warte eine Minute." }, 429);
  const { code } = (await request.json().catch(() => ({}))) as { code?: unknown };
  const sauber = typeof code === "string" ? code.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  // Löschen und Prüfen in einem Schritt: Jeder Code funktioniert genau einmal.
  const treffer = sauber.length === 8 &&
    (await env.DB.prepare("DELETE FROM zugang WHERE hash = ? AND art = 'code' AND bis > ? RETURNING hash").bind(await hash(sauber), Date.now()).first());
  if (!treffer) return antwort({ fehler: "Der Code stimmt nicht oder ist abgelaufen." }, 401);

  const token = zufall(40, "abcdefghijklmnopqrstuvwxyz0123456789");
  await env.DB.prepare("INSERT INTO zugang (hash, art, bis) VALUES (?, 'sitzung', ?)").bind(await hash(token), Date.now() + SITZUNG).run();
  return antwort({ ok: true }, 200, {
    "Set-Cookie": `${COOKIE}=${token}; Path=/; Max-Age=${SITZUNG / 1000}; Secure; HttpOnly; SameSite=Strict`,
  });
}

async function speichern(request: Request, env: Env): Promise<Response> {
  const neu = pruefe(await request.json().catch(() => null));
  if (typeof neu === "string") return antwort({ fehler: neu }, 400);
  const vorher = await ladeInhalt(env);
  const stand = await speichereInhalt(env, neu);
  if (stand === null) return antwort({ fehler: "Jemand anders hat gerade gespeichert. Lade die Seite neu und trag deine Änderung noch mal ein." }, 409);
  const weg = vorher.fotos.filter((f) => f.id.startsWith("u-") && !neu.fotos.some((n) => n.id === f.id));
  await Promise.all(weg.flatMap((f) => GROESSEN.map((g) => env.FOTOS.delete(`${f.id}/${g}`))));
  return antwort(await ladeInhalt(env));
}

async function hochladen(request: Request, env: Env): Promise<Response> {
  const daten = await request.formData().catch(() => null);
  const teile = await Promise.all(GROESSEN.map(async (g) => {
    const datei = daten?.get(g);
    if (!(datei instanceof File) || datei.size > 3_000_000) return null;
    const bytes = await datei.arrayBuffer();
    const [a, b] = new Uint8Array(bytes);
    return a === 0xff && b === 0xd8 ? bytes : null; // nur echte JPEGs
  }));
  if (teile.some((t) => !t)) return antwort({ fehler: "Das Foto konnte nicht gelesen werden." }, 400);
  const id = `u-${zufall(16, "abcdefghijklmnopqrstuvwxyz0123456789")}`;
  await Promise.all(GROESSEN.map((g, i) => env.FOTOS.put(`${id}/${g}`, teile[i]!)));
  return antwort({ id });
}

const darf = async (r: Request, env: Env, wofuer: string) =>
  (await env.FORMULAR_LIMIT.limit({ key: `${wofuer}:${r.headers.get("CF-Connecting-IP") ?? "?"}` })).success;

const gueltig = async (env: Env, token: string, art: string) =>
  !!(await env.DB.prepare("SELECT 1 FROM zugang WHERE hash = ? AND art = ? AND bis > ?").bind(await hash(token), art, Date.now()).first());

const cookie = (r: Request) =>
  r.headers.get("Cookie")?.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);

async function hash(text: string): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Gleichverteilt: Bytes, die das Alphabet verzerren würden, werden verworfen. */
function zufall(laenge: number, alphabet: string): string {
  const grenze = 256 - (256 % alphabet.length);
  let aus = "";
  while (aus.length < laenge) {
    for (const b of crypto.getRandomValues(new Uint8Array(laenge))) {
      if (b < grenze && aus.length < laenge) aus += alphabet[b % alphabet.length];
    }
  }
  return aus;
}
