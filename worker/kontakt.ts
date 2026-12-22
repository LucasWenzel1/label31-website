import { kontakt } from "../src/inhalte/kontakt";
import { antwort, gleicheHerkunft, type Env } from "./umgebung";

export async function nachricht(request: Request, env: Env): Promise<Response> {
  if (!gleicheHerkunft(request)) return antwort({ fehler: "herkunft" }, 403);
  const { success } = await env.FORMULAR_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unbekannt" });
  if (!success) return antwort({ fehler: "zu-viele" }, 429);

  const daten = await request.formData().catch(() => null);
  if (!daten) return antwort({ fehler: "eingabe" }, 400);
  // Zeilenumbrüche raus, damit niemand eigene Mail-Header einschleust.
  const zeile = (feld: string, max: number) => String(daten.get(feld) ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

  if (zeile("website", 200)) return antwort({ ok: true }); // Honigtopf: Bots füllen das unsichtbare Feld aus.

  const name = zeile("name", 120);
  const mail = zeile("email", 200);
  const wunsch = zeile("betreff", 60);
  const betreff = kontakt.betreffs.includes(wunsch) ? wunsch : "Allgemeine Anfrage";
  const text = String(daten.get("nachricht") ?? "").trim().slice(0, 5000);
  if (!name || !text || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return antwort({ fehler: "eingabe" }, 400);

  try {
    await env.EMAIL.send({
      to: kontakt.mail,
      from: { email: kontakt.absender, name: "LABEL.31 Website" },
      replyTo: mail,
      subject: `${betreff}: ${name}`,
      text: `Von: ${name} <${mail}>\nBetreff: ${betreff}\n\n${text}`,
    });
    return antwort({ ok: true });
  } catch (fehler) {
    console.error("Mailversand fehlgeschlagen", fehler);
    return antwort({ fehler: "versand" }, 502);
  }
}
