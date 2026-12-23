/**
 * Cookie-Banner im eigenen Look. Die Einwilligung selbst verwaltet Cloudflare Zaraz:
 * Ohne "Akzeptieren" lädt Zaraz kein Google Analytics und wir laden kein Cloudflare Web Analytics.
 */
interface Consent {
  APIReady?: boolean;
  modal: boolean;
  getAll(): Record<string, boolean | undefined>;
  setAll(ja: boolean): void;
  sendQueuedEvents(): void;
}
const consent = () => (window as unknown as { zaraz?: { consent?: Consent } }).zaraz?.consent;
const banner = document.querySelector<HTMLDialogElement>("#banner")!;
// Zaraz läuft nur auf labelthirtyone.com. In den Vorschauen ist der Banner nur zur Ansicht da, einmal je Tab.
const vorschau = location.hostname.endsWith(".workers.dev");
const gewaehlt = () => {
  if (/(?:^|; )zaraz-consent=/.test(document.cookie)) return true;
  try { return vorschau && sessionStorage.getItem("banner") === "gewählt"; } catch { return false; }
};
let pflicht = false; // Startseite und Eventseiten: erst wählen, dann weiter. Impressum und Datenschutz bleiben frei lesbar.

const zeige = () => { if (!banner.open) banner.showModal(); };
banner.addEventListener("click", (e) => {
  const wahl = (e.target as Element).closest("button")?.value;
  if (!wahl) return;
  consent()?.setAll(wahl === "ja");
  if (wahl === "ja") consent()?.sendQueuedEvents();
  else if (!vorschau) void raeumeAuf();
  miss();
  if (vorschau) try { sessionStorage.setItem("banner", "gewählt"); } catch { /* egal, dann fragt die Vorschau noch mal */ }
  pflicht = false;
  banner.close();
});
banner.addEventListener("cancel", (e) => { if (pflicht) e.preventDefault(); });
banner.addEventListener("close", () => { if (pflicht) zeige(); });
document.querySelectorAll("[data-cookies]").forEach((k) => k.addEventListener("click", zeige));

/** Cloudflare Web Analytics: Seitenaufrufe und Ladezeiten, ohne Cookies. Der Schlüssel ist öffentlich. */
let misst = false;
function miss() {
  if (misst || !consent()?.getAll()["statistik"]) return;
  misst = true;
  const skript = document.createElement("script");
  skript.type = "module";
  skript.src = "https://static.cloudflareinsights.com/beacon.min.js";
  skript.dataset["cfBeacon"] = '{"token": "dcec2a5ae6ab4a9baa275e0453f066ea"}';
  document.head.append(skript);
}
/** Nach dem Widerruf: Analytics-Cookies löschen (nur der Server kommt an sie heran) und eine laufende Messung beenden. */
async function raeumeAuf() {
  const lief = misst;
  if (lief) {
    // Das Messskript schickt beim Verlassen der Seite noch eine Meldung. Ab jetzt darf nur noch unsere eigene Domain erreicht werden.
    const sperre = document.createElement("meta");
    sperre.httpEquiv = "Content-Security-Policy";
    sperre.content = "connect-src 'self'";
    document.head.append(sperre);
  }
  await fetch("/api/widerruf", { method: "POST" }).catch(() => {});
  if (lief) location.reload();
}

function frage() {
  if (!/^\/(events\/.*)?$/.test(location.pathname) || gewaehlt()) return;
  pflicht = true;
  zeige();
}
function bereit() {
  // Das Fenster von Zaraz bleibt zu, sonst blockiert es unsichtbar die Seite.
  const zu = () => { const c = consent(); if (c?.modal) c.modal = false; };
  zu();
  new MutationObserver(zu).observe(document.body, { childList: true });
  miss();
  frage();
}
if (consent()?.APIReady) bereit();
else document.addEventListener("zarazConsentAPIReady", bereit, { once: true });
if (vorschau) frage();
export {};
