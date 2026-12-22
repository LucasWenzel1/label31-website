/**
 * Cookie-Banner im eigenen Look. Die Einwilligung selbst verwaltet Cloudflare Zaraz:
 * Ohne "Akzeptieren" lädt Zaraz kein Google Analytics.
 */
interface Consent {
  APIReady?: boolean;
  modal: boolean;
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
let pflicht = false; // Startseite: erst wählen, dann weiter. Impressum und Datenschutz bleiben frei lesbar.

const zeige = () => { if (!banner.open) banner.showModal(); };
banner.addEventListener("click", (e) => {
  const wahl = (e.target as Element).closest("button")?.value;
  if (!wahl) return;
  consent()?.setAll(wahl === "ja");
  if (wahl === "ja") consent()?.sendQueuedEvents();
  if (vorschau) try { sessionStorage.setItem("banner", "gewählt"); } catch { /* egal, dann fragt die Vorschau noch mal */ }
  pflicht = false;
  banner.close();
});
banner.addEventListener("cancel", (e) => { if (pflicht) e.preventDefault(); });
banner.addEventListener("close", () => { if (pflicht) zeige(); });
document.querySelectorAll("[data-cookies]").forEach((k) => k.addEventListener("click", zeige));

function frage() {
  if (location.pathname !== "/" || gewaehlt()) return;
  pflicht = true;
  zeige();
}
function bereit() {
  // Das Fenster von Zaraz bleibt zu, sonst blockiert es unsichtbar die Seite.
  const zu = () => { const c = consent(); if (c?.modal) c.modal = false; };
  zu();
  new MutationObserver(zu).observe(document.body, { childList: true });
  frage();
}
if (consent()?.APIReady) bereit();
else document.addEventListener("zarazConsentAPIReady", bereit, { once: true });
if (vorschau) frage();
export {};
