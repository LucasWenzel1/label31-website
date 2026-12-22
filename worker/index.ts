import { fotoTeile } from "../src/vorlagen/fotos";
import { terminTeile } from "../src/vorlagen/termine";
import { ladeInhalt, liefereFoto } from "./inhalt";
import { nachricht } from "./kontakt";
import { beispiele } from "./beispiele";
import { antwort, type Env } from "./umgebung";
import { verwaltung } from "./verwaltung";

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/") return startseite(request, env);
    if (pathname.startsWith("/foto/")) return liefereFoto(pathname, env);
    if (pathname.startsWith("/api/admin/")) return verwaltung(request, env, pathname);
    if (pathname === "/api/kontakt" && request.method === "POST") return nachricht(request, env);
    if (pathname.startsWith("/api/")) return antwort({ fehler: "Nicht gefunden." }, 404);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

/** Setzt die aktuellen Termine und Fotos in die fertige Seite ein. */
async function startseite(request: Request, env: Env): Promise<Response> {
  const frisch = new Request(request);
  frisch.headers.delete("If-None-Match"); // sonst käme ein 304 mit altem Inhalt
  const seite = await env.ASSETS.fetch(frisch);
  if (!seite.body || !seite.headers.get("Content-Type")?.includes("text/html")) return seite;

  let inhalt;
  try {
    inhalt = await ladeInhalt(env);
  } catch (fehler) {
    console.error("Inhalte nicht geladen, zeige den Stand vom letzten Build", fehler);
    return seite;
  }
  const zeigeBeispiele = env.BEISPIELE && new URL(request.url).searchParams.has("beispiele");
  const t = terminTeile(zeigeBeispiele ? [...inhalt.termine, ...beispiele()] : inhalt.termine);
  const f = fotoTeile(inhalt.bilder);
  const setze = (html: string) => ({ element: (el: Element) => { el.setInnerContent(html, { html: true }); } });
  const fertig = new HTMLRewriter()
    .on("#akzent", setze(t.akzent))
    .on("#held", setze(t.held))
    .on("#danach", setze(t.danach))
    .on("#leiste", setze(t.leiste))
    .on("#termindaten", setze(t.daten))
    .on("#kugel", { element: (el) => { el.setAttribute("data-kacheln", f.kacheln); } })
    .on("#fotoliste", setze(f.liste))
    .on("#fotosgross", setze(f.gross))
    .transform(seite);
  fertig.headers.delete("ETag");
  return fertig;
}
