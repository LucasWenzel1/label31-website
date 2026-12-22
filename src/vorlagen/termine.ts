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
    leiste: naechste?.tickets && !naechste.ausverkauft ? leiste(naechste) : "",
    daten: JSON.stringify(kommend.map(schema)).replace(/</g, "\\u003c"),
  };
}

const kurz = (t: Termin) => `${t.datum.slice(8, 10)}.${t.datum.slice(5, 7)}.`;
const uhr = (t: Termin) => `ab ${t.einlass.replace(":00", "")} Uhr`;
const tag = (t: Termin, laenge: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("de-DE", { weekday: laenge, timeZone: "UTC" }).format(new Date(t.datum));
const farben = (t: Termin) =>
  `--a:${t.farben[0]};--a-schrift:${schriftAuf(t.farben[0])};--b:${t.farben[1]};--b-schrift:${schriftAuf(t.farben[1])}`;

function held(t: Termin): string {
  const laenge = Math.max(4, ...t.gross.map((z) => z.toUpperCase().length));
  // Umlaute in einer unteren Zeile brauchen Platz nach oben
  const luft = /[ÄÖÜ]/i.test(t.gross.slice(1).join("")) ? ` style="line-height:1.04"` : "";
  const mehr = t.lineup?.length || t.details || t.adresse ? infos(t) : "";
  return `<i class="licht"></i><article class="held" style="--z:${laenge}">
    <h1 class="riesig"${luft} aria-label="${sicher(t.name)}">${t.gross.map((z) => `<span>${sicher(z)}</span>`).join("")}${t.zusatz ? `<em>${sicher(t.zusatz)}</em>` : ""}</h1>
    <div class="daten"><p class="wann">${tag(t)}, ${kurz(t)} ${uhr(t)}</p><p>${sicher(t.info)}</p>${mehr && `<button type="button" class="textlink" data-infos>${t.lineup?.length ? "Line-up und Infos" : "Mehr Infos"}</button>`}</div>
    ${t.ausverkauft ? `<p class="knopf">Ausverkauft</p>` : t.tickets ? `<a class="knopf" href="${sicher(t.tickets)}">Tickets kaufen</a>` : t.frei ? `<p class="knopf">Eintritt frei</p>` : ""}
  </article>${mehr && `<dialog id="infos" aria-label="${sicher(t.name)}, Infos">${mehr}<button type="button" class="knopf" data-zu>Schließen</button></dialog>`}`;
}

const ohneTermin = `<article class="held">
    <h1 class="riesig"><span>We craft</span><span>experience</span></h1>
    <div class="daten"><p>Elektronische Partys aus Darmstadt. Der nächste Termin steht zuerst auf Instagram.</p></div>
    <a class="knopf" href="${kontakt.instagram}">Auf Instagram folgen</a>
  </article>`;

/** Eine Zeile je Termin. Antippen klappt sie auf, der Ticket-Button daneben bleibt in beiden Zuständen da. */
function zeile(t: Termin): string {
  const mehr = infos(t);
  const kopf = `<span class="riesig">${kurz(t)}</span><strong class="riesig">${sicher(t.name)}</strong><span class="wo">${tag(t, "short")}, ${uhr(t)}<br>${sicher(t.ort)}${mehr && `<br><u></u>`}</span>`;
  const rechts = t.ausverkauft ? `<span class="marke">Ausverkauft</span>`
    : t.tickets ? `<a class="knopf" href="${sicher(t.tickets)}" aria-label="Tickets für ${sicher(t.name)}">Tickets</a>`
    : t.frei ? `<span class="marke">Eintritt frei</span>` : "";
  return `<li style="${farben(t)}"${rechts ? ` class="mit"` : ""}>${mehr ? `<details><summary>${kopf}</summary>${mehr}</details>` : `<div class="zeile">${kopf}</div>`}${rechts}</li>`;
}

/** Line-up, Ort und alles Weitere. Leer, wenn nichts davon eingetragen ist. */
function infos(t: Termin): string {
  if (!t.info && !t.details && !t.adresse && !t.lineup?.length) return "";
  const absaetze = [t.info, ...(t.details ?? "").split(/\n+/)].filter(Boolean).map((a) => `<p>${sicher(a)}</p>`).join("");
  const karte = t.adresse && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.ort}, ${t.adresse}`)}`;
  return `<div class="infos">
    <div>${absaetze}<p><b>${sicher(t.ort)}</b>${karte ? `<br>${sicher(t.adresse!)}<br><a href="${sicher(karte)}" target="_blank" rel="noopener">Auf der Karte öffnen</a>` : ""}</p></div>
    ${t.lineup?.length ? `<div><b>Line-up</b><ul class="riesig">${t.lineup.map((n) => `<li>${sicher(n)}</li>`).join("")}</ul></div>` : ""}
  </div>`;
}

const leiste = (t: Termin) =>
  `<a href="${sicher(t.tickets!)}"><span>${kurz(t)} ${sicher(t.name)}</span><strong>Tickets</strong></a>`;

const schema = (t: Termin) => ({
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  name: t.name,
  startDate: berlin(t.datum, t.einlass).toISOString(),
  description: t.info,
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "Place", name: t.ort, address: { "@type": "PostalAddress", ...(t.adresse && { streetAddress: t.adresse }), addressLocality: "Darmstadt", addressCountry: "DE" } },
  organizer: { "@type": "Organization", name: "LABEL.31", url: "https://labelthirtyone.com/", sameAs: [kontakt.instagram] },
  ...(t.lineup?.length && { performer: t.lineup.map((name) => ({ "@type": "PerformingGroup", name })) }),
  ...(t.frei && { isAccessibleForFree: true }),
  ...(t.tickets && { offers: { "@type": "Offer", url: t.tickets, availability: `https://schema.org/${t.ausverkauft ? "SoldOut" : "InStock"}` } }),
});
