import { kontakt } from "../src/inhalte/kontakt";

interface Env {
  ASSETS: Fetcher;
  EMAIL: SendEmail;
  FORMULAR_LIMIT: RateLimit;
}

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/") return startseite(request, env);
    if (pathname === "/api/kontakt") {
      if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
      return nachricht(request, env);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

/** Entfernt abgelaufene Termine, bevor die Seite rausgeht. Dafür ist kein neuer Build nötig. */
async function startseite(request: Request, env: Env): Promise<Response> {
  // Ohne If-None-Match, sonst käme ein 304 mit einem längst vergangenen Termin zurück.
  const frisch = new Request(request);
  frisch.headers.delete("If-None-Match");
  const seite = await env.ASSETS.fetch(frisch);
  if (!seite.body || !seite.headers.get("Content-Type")?.includes("text/html")) return seite;

  const jetzt = Date.now();
  const antwort = new HTMLRewriter()
    .on("[data-bis]", {
      element(el) {
        if (Number(el.getAttribute("data-bis")) < jetzt) el.remove();
      },
    })
    .transform(seite);
  antwort.headers.delete("ETag");
  return antwort;
}

async function nachricht(request: Request, env: Env): Promise<Response> {
  const antwort = (status: number, fehler?: string) =>
    Response.json(fehler ? { fehler } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

  if (request.headers.get("Origin") !== new URL(request.url).origin) return antwort(403, "herkunft");

  const { success } = await env.FORMULAR_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unbekannt" });
  if (!success) return antwort(429, "zu-viele");

  let daten: FormData;
  try {
    daten = await request.formData();
  } catch {
    return antwort(400, "eingabe");
  }
  // Zeilenumbrüche raus, damit niemand eigene Mail-Header einschleust.
  const zeile = (feld: string, max: number) =>
    String(daten.get(feld) ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

  if (zeile("website", 200)) return antwort(200); // Honigtopf: Bots füllen das unsichtbare Feld aus.

  const name = zeile("name", 120);
  const mail = zeile("email", 200);
  const wunsch = zeile("betreff", 60);
  const betreff = kontakt.betreffs.includes(wunsch) ? wunsch : "Allgemeine Anfrage";
  const text = String(daten.get("nachricht") ?? "").trim().slice(0, 5000);
  if (!name || !text || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return antwort(400, "eingabe");

  try {
    await env.EMAIL.send({
      to: kontakt.mail,
      from: { email: "website@labelthirtyone.com", name: "LABEL.31 Website" },
      replyTo: mail,
      subject: `${betreff}: ${name}`,
      text: `Von: ${name} <${mail}>\nBetreff: ${betreff}\n\n${text}`,
    });
    return antwort(200);
  } catch (fehler) {
    console.error("Mailversand fehlgeschlagen", fehler);
    return antwort(502, "versand");
  }
}
