import type { FormatId } from "./formate";

export interface Termin {
  name: string;
  /** JJJJ-MM-TT */
  datum: string;
  /** HH:MM */
  einlass: string;
  ort: string;
  format: FormatId;
  info: string;
  tickets: string;
  ausverkauft?: boolean;
}

/**
 * Neuer Termin: Block kopieren, ausfüllen, speichern.
 * Vorbei? Der Worker nimmt den Termin um 8 Uhr am nächsten Morgen von der Seite.
 * Der Eintrag hier kann danach gelöscht werden.
 */
export const termine: Termin[] = [
  {
    name: "HomeSession Vol.\u00a05",
    datum: "2026-12-31",
    einlass: "20:00",
    ort: "Darmstadt",
    format: "homesession",
    info: "NYE Edition mit @pregame.da. 3 Floors, 15 DJs.",
    tickets: "https://www.tickettailor.com/events/label31/2575956",
  },
];
