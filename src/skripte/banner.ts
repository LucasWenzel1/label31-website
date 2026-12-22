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
const banner = document.querySelector<HTMLElement>("#banner")!;
const gewaehlt = () => /(?:^|; )zaraz-consent=/.test(document.cookie);

// Der Banner meldet seine Höhe, damit er den Ticket-Button nicht verdeckt.
const hoehe = () => document.documentElement.style.setProperty("--banner", `${banner.hidden ? 0 : banner.offsetHeight}px`);
const zeige = (ja: boolean) => { banner.hidden = !ja; hoehe(); };
addEventListener("resize", hoehe);

banner.addEventListener("click", (e) => {
  const wahl = (e.target as Element).closest("button")?.value;
  if (!wahl) return;
  consent()?.setAll(wahl === "ja");
  if (wahl === "ja") consent()?.sendQueuedEvents();
  zeige(false);
});
document.querySelectorAll("[data-cookies]").forEach((k) => k.addEventListener("click", () => zeige(true)));

function bereit() {
  // Das Fenster von Zaraz bleibt zu, sonst blockiert es unsichtbar die Seite.
  const zu = () => { const c = consent(); if (c?.modal) c.modal = false; };
  zu();
  new MutationObserver(zu).observe(document.body, { childList: true });
  if (!gewaehlt()) zeige(true);
}
if (consent()?.APIReady) bereit();
else document.addEventListener("zarazConsentAPIReady", bereit, { once: true });

// Zaraz läuft nur auf labelthirtyone.com. In den Vorschauen zeigt sich der Banner trotzdem, damit man ihn beurteilen kann.
if (location.hostname.endsWith(".workers.dev")) zeige(true);
export {};
