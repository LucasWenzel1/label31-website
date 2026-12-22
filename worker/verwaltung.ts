import { kontakt } from "../src/inhalte/kontakt";
import { GROESSEN, ladeInhalt, vergissInhalt, pruefe, speichereInhalt } from "./inhalt";
import { antwort, gleicheHerkunft, type Env } from "./umgebung";

const COOKIE = "__Host-l31";
const MINUTE = 60_000;
const SITZUNG = 30 * 24 * 60 * MINUTE;

/**
 * Anmeldung mit Passwort oder mit einem Code an das LABEL.31-Postfach.
 * Das Passwort legt man über einen einmaligen Link (/admin#einrichten=...) oder angemeldet im Pflegebereich fest.
 */
export async function verwaltung(request: Request, env: Env, pfad: string): Promise<Response> {
  const art = `${request.method} ${pfad}`;
  if (request.method !== "GET" && !gleicheHerkunft(request)) return antwort({ fehler: "Nicht erlaubt." }, 403);

  if (art === "POST /api/admin/code") return schickeCode(request, env);
  if (art === "POST /api/admin/anmelden") return anmelden(request, env);

  if (art === "POST /api/admin/einrichten") return einrichten(request, env);

  const sitzung = cookie(request);
  if (!sitzung || !(await gueltig(env, sitzung, "sitzung"))) return antwort({ fehler: "Bitte anmelden." }, 401);

  if (art === "GET /api/admin/inhalt") return antwort(await ladeInhalt(env));
  if (art === "PUT /api/admin/inhalt") return speichern(request, env);
  if (art === "POST /api/admin/passwort") return setzePasswort(env, await passwortAus(request));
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
  const { code, passwort } = (await request.json().catch(() => ({}))) as { code?: unknown; passwort?: unknown };
  if (typeof passwort === "string") {
    return (await stimmt(env, passwort.slice(0, 200))) ? neueSitzung(env) : antwort({ fehler: "Das Passwort stimmt nicht." }, 401);
  }
  const sauber = typeof code === "string" ? code.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  // Löschen und Prüfen in einem Schritt: Jeder Code funktioniert genau einmal.
  const treffer = sauber.length === 8 &&
    (await env.DB.prepare("DELETE FROM zugang WHERE hash = ? AND art = 'code' AND bis > ? RETURNING hash").bind(await hash(sauber), Date.now()).first());
  if (!treffer) return antwort({ fehler: "Der Code stimmt nicht oder ist abgelaufen." }, 401);
  return neueSitzung(env);
}

async function neueSitzung(env: Env): Promise<Response> {
  const token = zufall(40, "abcdefghijklmnopqrstuvwxyz0123456789");
  await env.DB.prepare("INSERT INTO zugang (hash, art, bis) VALUES (?, 'sitzung', ?)").bind(await hash(token), Date.now() + SITZUNG).run();
  return antwort({ ok: true }, 200, {
    "Set-Cookie": `${COOKIE}=${token}; Path=/; Max-Age=${SITZUNG / 1000}; Secure; HttpOnly; SameSite=Strict`,
  });
}

/** Einmaliger Link: Er wird erst verbraucht, wenn das neue Passwort lang genug ist. */
async function einrichten(request: Request, env: Env): Promise<Response> {
  if (!(await darf(request, env, "einrichten"))) return antwort({ fehler: "Zu viele Versuche. Warte eine Minute." }, 429);
  const { token, passwort } = (await request.json().catch(() => ({}))) as { token?: unknown; passwort?: unknown };
  if (typeof token !== "string" || typeof passwort !== "string") return antwort({ fehler: "Die Eingabe ist unvollständig." }, 400);
  if (!langGenug(passwort)) return antwort({ fehler: ZU_KURZ }, 400);
  const treffer = await env.DB.prepare("DELETE FROM zugang WHERE hash = ? AND art = 'einrichten' AND bis > ? RETURNING hash").bind(await hash(token), Date.now()).first();
  if (!treffer) return antwort({ fehler: "Der Link wurde schon benutzt oder ist abgelaufen." }, 403);
  return setzePasswort(env, passwort);
}

const ZU_KURZ = "Das Passwort braucht mindestens 12 Zeichen.";
const langGenug = (p: string) => p.length >= 12 && p.length <= 200;
const passwortAus = async (r: Request) => String(((await r.json().catch(() => ({}))) as { passwort?: unknown }).passwort ?? "");

/** Ein neues Passwort meldet alle anderen Geräte ab. */
async function setzePasswort(env: Env, passwort: string): Promise<Response> {
  if (!langGenug(passwort)) return antwort({ fehler: ZU_KURZ }, 400);
  const salz = zufall(32, "0123456789abcdef");
  await env.DB.batch([
    env.DB.prepare("INSERT INTO passwort (id, salz, hash) VALUES (1, ?1, ?2) ON CONFLICT (id) DO UPDATE SET salz = ?1, hash = ?2").bind(salz, await streck(passwort, salz)),
    env.DB.prepare("DELETE FROM zugang WHERE art = 'sitzung'"),
  ]);
  return neueSitzung(env);
}

async function stimmt(env: Env, passwort: string): Promise<boolean> {
  const p = await env.DB.prepare("SELECT salz, hash FROM passwort WHERE id = 1").first<{ salz: string; hash: string }>();
  if (!p) return false;
  const bytes = (t: string) => new TextEncoder().encode(t);
  return crypto.subtle.timingSafeEqual(bytes(await streck(passwort, p.salz)), bytes(p.hash));
}

/** PBKDF2 mit 100.000 Runden, mehr lässt Cloudflare nicht zu. */
async function streck(passwort: string, salz: string): Promise<string> {
  const schluessel = await crypto.subtle.importKey("raw", new TextEncoder().encode(passwort), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salz), iterations: 100_000 }, schluessel, 256));
}

async function speichern(request: Request, env: Env): Promise<Response> {
  const neu = pruefe(await request.json().catch(() => null));
  if (typeof neu === "string") return antwort({ fehler: neu }, 400);
  const vorher = await ladeInhalt(env);
  const stand = await speichereInhalt(env, neu);
  await vergissInhalt(request); // eigene Änderung sofort sehen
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
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
}
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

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
