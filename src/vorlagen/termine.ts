import type { Termin } from "../inhalte/termine";
import { kontakt } from "../inhalte/kontakt";
import { berlin, ende } from "../inhalte/zeit";
import { laenge, titel } from "../inhalte/titel";
import { lesbarAufSchwarz, schriftAuf, sicher } from "./html";

/** Baut alles rund um die Termine. Läuft beim Build und bei jedem Aufruf im Worker. */
export function terminTeile(alle: Termin[], jetzt = Date.now()) {
  const kommend = mitAdressen(alle, jetzt);
  const [naechste, ...danach] = kommend;
  return {
    akzent: naechste ? `html:root{${farben(naechste)}}` : "",
    held: naechste ? held(naechste) : ohneTermin,
    danach: danach.map(zeile).join(""),
    leiste: naechste?.tickets && !naechste.ausverkauft ? leiste(naechste) : "",
  };
}

type Kommend = Termin & { seite: string };

/** Kommende Termine mit der Adresse ihrer Eventseite. Gibt es einen Namen doppelt, bekommt der spätere sein Datum dazu. */
export function mitAdressen(alle: Termin[], jetzt = Date.now()): Kommend[] {
  const vergeben = new Set<string>();
  return alle
    .filter((t) => ende(t.datum).getTime() > jetzt)
    .sort((a, b) => (a.datum + a.einlass).localeCompare(b.datum + b.einlass))
    .map((t) => {
      const kurzname = adresse(t.name);
      const seite = vergeben.has(kurzname) ? `${kurzname}-${t.datum}` : kurzname;
      vergeben.add(kurzname);
      return { ...t, seite: `/events/${seite}` };
    });
}
const adresse = (name: string) =>
  name.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "party";

/** Findet den Termin zu einer Adresse, auch bei anderer Schreibweise ("home-session-vol-5") oder mit Datum dahinter. */
export function findeTermin(kommend: Kommend[], pfad: string): Kommend | undefined {
  const glatt = (s: string) => s.replace(/^\/events\//, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
  const gesucht = glatt(pfad);
  return kommend.find((t) => glatt(t.seite) === gesucht) ?? kommend.find((t) => glatt(adresse(t.name) + t.datum) === gesucht);
}

/** Alles für die eigene Seite eines Termins. */
export function eventTeile(t: Kommend, kommend: Kommend[]) {
  const wann = `${tag(t)}, ${kurz(t)}${t.datum.slice(0, 4)} ${uhr(t)}`;
  const karte = kartenlink(t);
  const absaetze = [t.info, ...(t.details ?? "").split(/\n+/)].filter(Boolean).map((a) => `<p>${sicher(a)}</p>`).join("");
  const weitere = kommend.filter((x) => x.seite !== t.seite);
  const beschreibung = `${t.name} von LABEL.31: ${wann}, ${t.ort}. ${t.info}`.trim();
  return {
    titel: `${t.name} am ${kurz(t)}${t.datum.slice(0, 4)}, ${t.ort} | LABEL.31`,
    beschreibung: beschreibung.length > 200 ? `${beschreibung.slice(0, 197)}…` : beschreibung,
    akzent: `html:root{${farben(t)}}`,
    kopf: `${titelzeilen(t)}<p class="wann">${wann}</p>${angebot(t)}`,
    bild: t.bild ? `https://labelthirtyone.com/foto/${t.bild}/gross` : "",
    infos: `<div>${absaetze || (t.lineup?.length ? "" : `<p>Mehr Infos folgen auf Instagram: <a href="${kontakt.instagram}">@label.thirtyone</a></p>`)}<h2>Wo</h2><p>${sicher(t.ort)}${karte ? `<br>${sicher(t.adresse!)}<br><a href="${sicher(karte)}" target="_blank" rel="noopener">Auf der Karte öffnen</a>` : ""}</p></div>${
      t.lineup?.length ? `<div><h2>Line-up</h2><ul class="riesig">${t.lineup.map((n) => `<li>${sicher(n)}</li>`).join("")}</ul></div>` : ""}${
      t.bild ? `<img src="/foto/${sicher(t.bild)}/gross" alt="Flyer: ${sicher(t.name)}" loading="lazy" decoding="async">` : ""}`,
    weitere: weitere.length ? `<h2>Weitere Termine</h2><ul>${weitere.map((x) => `<li><a href="${x.seite}">${kurz(x)} ${sicher(x.name)}</a></li>`).join("")}</ul>` : "",
    daten: JSON.stringify(schema(t)).replace(/</g, "\\u003c"),
  };
}

const kurz = (t: Termin) => `${t.datum.slice(8, 10)}.${t.datum.slice(5, 7)}.`;
const uhr = (t: Termin) => `ab ${t.einlass.replace(":00", "")} Uhr`;
const tag = (t: Termin, laenge: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("de-DE", { weekday: laenge, timeZone: "UTC" }).format(new Date(t.datum));
const farben = (t: Termin) => {
  const [a, b] = t.farben.map(lesbarAufSchwarz) as [string, string];
  return `--a:${a};--a-schrift:${schriftAuf(a)};--b:${b};--b-schrift:${schriftAuf(b)}`;
};

function held(t: Kommend): string {
  return `<i class="licht"></i><article class="held">
    ${titelzeilen(t)}
    <div class="daten"><p class="wann">${tag(t)}, ${kurz(t)} ${uhr(t)}</p>${t.info && `<p>${sicher(t.info)}</p>`}<a class="textlink" href="${t.seite}">${t.lineup?.length ? "Line-up und alle Infos" : "Alle Infos zur Party"}</a></div>
    ${angebot(t)}
  </article>`;
}

/** Der Name in großen Zeilen. --z ist die längste Zeile, damit sie genau in die Breite passt. */
function titelzeilen(t: Termin): string {
  const { zeilen, zusatz } = titel(t);
  // Umlaute in einer unteren Zeile brauchen Platz nach oben
  const luft = /[ÄÖÜ]/i.test(zeilen.slice(1).join("")) ? ";line-height:1.04" : "";
  return `<h1 class="riesig" style="--z:${laenge(zeilen)}${luft}" aria-label="${sicher(t.name)}">${zeilen.map((z) => `<span>${sicher(z)}</span>`).join(" ")}${zusatz ? ` <em>${sicher(zusatz)}</em>` : ""}</h1>`;
}
const angebot = (t: Termin) =>
  t.ausverkauft ? `<p class="knopf">Ausverkauft</p>` : t.tickets ? `<a class="knopf" href="${sicher(t.tickets)}">Tickets kaufen</a>` : t.frei ? `<p class="knopf">Eintritt frei</p>` : "";
const kartenlink = (t: Termin) =>
  t.adresse && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.ort}, ${t.adresse}`)}`;

const ohneTermin = `<article class="held">
    <h1 class="riesig"><span>We craft</span><span>experience</span></h1>
    <div class="daten"><p>Elektronische Partys aus Darmstadt. Der nächste Termin steht zuerst auf Instagram.</p></div>
    <a class="knopf" href="${kontakt.instagram}">Auf Instagram folgen</a>
  </article>`;

/** Eine Zeile je Termin. Antippen klappt sie auf, der Ticket-Button daneben bleibt in beiden Zuständen da. */
function zeile(t: Kommend): string {
  const mehr = infos(t);
  const kopf = `<span class="riesig">${kurz(t)}</span><strong class="riesig">${mehr ? sicher(t.name) : `<a href="${t.seite}">${sicher(t.name)}</a>`}</strong><span class="wo">${tag(t, "short")}, ${uhr(t)}<br>${sicher(t.ort)}${mehr && `<br><u></u>`}</span>`;
  const rechts = t.ausverkauft ? `<span class="marke">Ausverkauft</span>`
    : t.tickets ? `<a class="knopf" href="${sicher(t.tickets)}" aria-label="Tickets für ${sicher(t.name)}">Tickets</a>`
    : t.frei ? `<span class="marke">Eintritt frei</span>` : "";
  return `<li style="${farben(t)}"${rechts ? ` class="mit"` : ""}>${mehr ? `<details><summary>${kopf}</summary>${mehr}</details>` : `<div class="zeile">${kopf}</div>`}${rechts}</li>`;
}

/** Line-up, Ort und alles Weitere. Leer, wenn nichts davon eingetragen ist. */
function infos(t: Kommend): string {
  if (!t.info && !t.details && !t.adresse && !t.lineup?.length) return "";
  const absaetze = [t.info, ...(t.details ?? "").split(/\n+/)].filter(Boolean).map((a) => `<p>${sicher(a)}</p>`).join("");
  const karte = kartenlink(t);
  return `<div class="infos">
    <div>${absaetze}<p><b>${sicher(t.ort)}</b>${karte ? `<br>${sicher(t.adresse!)}<br><a href="${sicher(karte)}" target="_blank" rel="noopener">Auf der Karte öffnen</a>` : ""}</p><p><a href="${t.seite}">Zur Eventseite</a></p></div>
    ${t.lineup?.length ? `<div><b>Line-up</b><ul class="riesig">${t.lineup.map((n) => `<li>${sicher(n)}</li>`).join("")}</ul></div>` : ""}
  </div>`;
}

const leiste = (t: Termin) =>
  `<a href="${sicher(t.tickets!)}"><span>${kurz(t)} ${sicher(t.name)}</span><strong>Tickets</strong></a>`;

const schema = (t: Kommend) => ({
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  name: t.name,
  url: `https://labelthirtyone.com${t.seite}`,
  image: [t.bild ? `https://labelthirtyone.com/foto/${t.bild}/gross` : "https://labelthirtyone.com/og.jpg"],
  startDate: berlin(t.datum, t.einlass).toISOString(),
  ...(t.info && { description: t.info }),
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "Place", name: t.ort, address: { "@type": "PostalAddress", ...(t.adresse && { streetAddress: t.adresse }), addressLocality: "Darmstadt", addressCountry: "DE" } },
  organizer: { "@type": "Organization", name: "LABEL.31", url: "https://labelthirtyone.com/", sameAs: [kontakt.instagram] },
  ...(t.lineup?.length && { performer: t.lineup.map((name) => ({ "@type": "PerformingGroup", name })) }),
  ...(t.frei && { isAccessibleForFree: true }),
  ...(t.tickets && { offers: { "@type": "Offer", url: t.tickets, availability: `https://schema.org/${t.ausverkauft ? "SoldOut" : "InStock"}` } }),
});
