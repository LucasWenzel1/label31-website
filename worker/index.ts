import { fotoTeile } from "../src/vorlagen/fotos";
import { eventTeile, findeTermin, mitAdressen, terminTeile } from "../src/vorlagen/termine";
import { ladeInhalt, liefereFoto, raeumeAlteTermine, schnelleZeile } from "./inhalt";
import { nachricht } from "./kontakt";
import { mitBeispielen } from "./beispiele";
import { antwort, gleicheHerkunft, type Env } from "./umgebung";
import { verwaltung } from "./verwaltung";

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/") return startseite(request, env, ctx);
    if (pathname === "/sitemap.xml") return sitemap(request, env, ctx);
    if (/^\/events?(\/|$)/.test(pathname)) return eventseite(request, env, ctx, pathname);
    if (pathname.startsWith("/foto/")) return liefereFoto(pathname, env);
    if (pathname.startsWith("/api/admin/")) return verwaltung(request, env, pathname);
    if (pathname === "/api/widerruf" && request.method === "POST") return widerruf(request);
    if (pathname === "/api/kontakt" && request.method === "POST") return nachricht(request, env);
    if (pathname.startsWith("/api/")) return antwort({ fehler: "Nicht gefunden." }, 404);
    return env.ASSETS.fetch(request);
  },
  /** Jeden Morgen: Termine löschen, die seit 30 Tagen vorbei sind. Unsichtbar sind sie schon ab 8 Uhr am Tag danach. */
  async scheduled(_ereignis, env) {
    await raeumeAlteTermine(env);
  },
} satisfies ExportedHandler<Env>;

/** Setzt die aktuellen Termine und Fotos in die fertige Seite ein. */
async function startseite(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const frisch = new Request(request);
  frisch.headers.delete("If-None-Match"); // sonst käme ein 304 mit altem Inhalt
  const seite = await env.ASSETS.fetch(frisch);
  if (!seite.body || !seite.headers.get("Content-Type")?.includes("text/html")) return seite;

  let inhalt;
  try {
    inhalt = await ladeInhalt(env, await schnelleZeile(request, env, ctx));
  } catch (fehler) {
    console.error("Inhalte nicht geladen, zeige den Stand vom letzten Build", fehler);
    return seite;
  }
  const zeigeBeispiele = env.BEISPIELE && new URL(request.url).searchParams.has("beispiele");
  const t = terminTeile(zeigeBeispiele ? mitBeispielen(inhalt.termine) : inhalt.termine);
  const f = fotoTeile(inhalt.bilder);
  const fertig = new HTMLRewriter()
    .on("#akzent", setze(t.akzent))
    .on("#held", setze(t.held))
    .on("#danach", setze(t.danach))
    .on("#leiste", setze(t.leiste))
    .on("#kugel", { element: (el) => { el.setAttribute("data-kacheln", f.kacheln); } })
    .on("#fotoliste", setze(f.liste))
    .on("#fotosgross", setze(f.gross))
    .transform(seite);
  fertig.headers.delete("ETag");
  return fertig;
}

const setze = (html: string) => ({ element: (el: Element) => { el.setInnerContent(html, { html: true }); } });

/** Eigene Seite je kommendem Termin. Vorbei, gelöscht oder unbekannt: zur Startseite, dort steht immer die nächste Party. */
async function eventseite(request: Request, env: Env, ctx: ExecutionContext, pfad: string): Promise<Response> {
  const zu = (ziel: string, status = 302) => Response.redirect(new URL(ziel, request.url).href, status);
  const { termine } = await ladeInhalt(env, await schnelleZeile(request, env, ctx));
  let kommend = mitAdressen(termine);
  let t = findeTermin(kommend, pfad);
  if (!t && env.BEISPIELE) t = findeTermin((kommend = mitAdressen(mitBeispielen(termine))), pfad);
  if (!t) return zu("/");
  if (t.seite !== pfad) return zu(t.seite);

  const seite = await env.ASSETS.fetch(new URL("/event", request.url));
  if (!seite.ok) return zu("/");
  const e = eventTeile(t, kommend);
  const adresse = `https://labelthirtyone.com${t.seite}`;
  const wert = (name: string, inhalt: string) => ({ element: (el: Element) => { el.setAttribute(name, inhalt); } });
  const fertig = new HTMLRewriter()
    .on("title", { element: (el) => { el.setInnerContent(e.titel); } })
    .on('meta[name="description"], meta[property="og:description"]', wert("content", e.beschreibung))
    .on('meta[property="og:title"]', wert("content", e.titel))
    .on('meta[property="og:url"]', wert("content", adresse))
    .on('link[rel="canonical"]', wert("href", adresse))
    .on('meta[property="og:image"]', { element: (el) => { if (e.bild) el.setAttribute("content", e.bild); } })
    .on("#akzent", setze(e.akzent))
    .on("#eventdaten", setze(e.daten))
    .on("#kopf", setze(e.kopf))
    .on("#einzelheiten", setze(e.infos))
    .on("#weitere", setze(e.weitere))
    .transform(seite);
  fertig.headers.delete("ETag");
  return fertig;
}

async function sitemap(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const { termine } = await ladeInhalt(env, await schnelleZeile(request, env, ctx));
  const orte = ["/", ...mitAdressen(termine).map((t) => t.seite)].map((s) => `  <url><loc>https://labelthirtyone.com${s}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${orte.join("\n")}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}

/** Löscht die Cookies von Google Analytics, die Zaraz gesetzt hat. JavaScript kommt an sie nicht heran (HttpOnly). */
function widerruf(request: Request): Response {
  if (!gleicheHerkunft(request)) return antwort({ fehler: "Nicht erlaubt." }, 403);
  const fertig = antwort({ ok: true });
  for (const name of ["cfz_google-analytics_v4", "cfzs_google-analytics_v4"]) {
    fertig.headers.append("Set-Cookie", `${name}=; Domain=labelthirtyone.com; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax`);
  }
  return fertig;
}
