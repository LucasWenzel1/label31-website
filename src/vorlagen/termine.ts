import type { Termin } from "../inhalte/termine";
import { kontakt } from "../inhalte/kontakt";
import { berlin, ende } from "../inhalte/zeit";
import { schriftAuf, sicher } from "./html";

/** Baut alles rund um die Termine. Läuft beim Build und bei jedem Aufruf im Worker. */
export function terminTeile(alle: Termin[], jetzt = Date.now()) {
  const kommend = alle
    .filter((t) => ende(t.datum).getTime() > jetzt)
    .sort((a, b) => (a.datum + a.einlass).localeCompare(b.datum + b.einlass));
  const [naechste, ...danach] = kommend;
  return {
    akzent: naechste ? `html:root{${farben(naechste)}}` : "",
    held: naechste ? held(naechste) : ohneTermin,
    danach: danach.map(zeile).join(""),
    leiste: naechste && !naechste.ausverkauft ? leiste(naechste) : "",
    daten: JSON.stringify(kommend.map(schema)).replace(/</g, "\\u003c"),
  };
}

const kurz = (t: Termin) => `${t.datum.slice(8, 10)}.${t.datum.slice(5, 7)}.`;
const uhr = (t: Termin) => `ab ${t.einlass.replace(":00", "")} Uhr`;
const tag = (t: Termin) =>
  new Intl.DateTimeFormat("de-DE", { weekday: "long", timeZone: "UTC" }).format(new Date(t.datum));
const farben = (t: Termin) =>
  `--a:${t.farben[0]};--a-schrift:${schriftAuf(t.farben[0])};--b:${t.farben[1]};--b-schrift:${schriftAuf(t.farben[1])}`;

function held(t: Termin): string {
  const laenge = Math.max(4, ...t.gross.map((z) => z.length));
  return `<i class="licht"></i><article class="held" style="--z:${laenge}">
    <h1 class="riesig" aria-label="${sicher(t.name)}">${t.gross.map((z) => `<span>${sicher(z)}</span>`).join("")}${t.zusatz ? `<em>${sicher(t.zusatz)}</em>` : ""}</h1>
    <div class="daten"><p class="wann">${tag(t)}, ${kurz(t)} ${uhr(t)}</p><p>${sicher(t.info)}</p></div>
    ${t.ausverkauft ? `<p class="knopf">Ausverkauft</p>` : `<a class="knopf" href="${sicher(t.tickets)}">Tickets kaufen</a>`}
  </article>`;
}

const ohneTermin = `<article class="held">
    <h1 class="riesig"><span>We craft</span><span>experience</span></h1>
    <div class="daten"><p>Elektronische Partys aus Darmstadt. Der nächste Termin steht zuerst auf Instagram.</p></div>
    <a class="knopf" href="${kontakt.instagram}">Auf Instagram folgen</a>
  </article>`;

const zeile = (t: Termin) =>
  `<li style="${farben(t)}"><a href="${sicher(t.tickets)}"><span class="riesig">${kurz(t)}</span><strong class="riesig">${sicher(t.name)}</strong><span>${tag(t)}, ${uhr(t)}<br>${sicher(t.ort)}</span><b>${t.ausverkauft ? "Ausverkauft" : "Tickets"}</b></a></li>`;

const leiste = (t: Termin) =>
  `<a href="${sicher(t.tickets)}"><span>${kurz(t)} ${sicher(t.name)}</span><strong>Tickets</strong></a>`;

const schema = (t: Termin) => ({
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  name: t.name,
  startDate: berlin(t.datum, t.einlass).toISOString(),
  description: t.info,
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "Place", name: t.ort, address: { "@type": "PostalAddress", addressLocality: "Darmstadt", addressCountry: "DE" } },
  organizer: { "@type": "Organization", name: "LABEL.31", url: "https://labelthirtyone.com/", sameAs: [kontakt.instagram] },
  offers: { "@type": "Offer", url: t.tickets, availability: `https://schema.org/${t.ausverkauft ? "SoldOut" : "InStock"}` },
});
