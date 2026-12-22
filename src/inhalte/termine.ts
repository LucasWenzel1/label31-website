export interface Termin {
  name: string;
  /** So steht der Name groß auf dem ersten Bildschirm, eine Zeile je Eintrag */
  gross: string[];
  /** Kleiner darunter in der Flyerfarbe, z. B. "Vol. 5" */
  zusatz?: string;
  /** JJJJ-MM-TT */
  datum: string;
  /** HH:MM */
  einlass: string;
  ort: string;
  info: string;
  tickets: string;
  ausverkauft?: boolean;
  /** Die zwei Farben vom Flyer: [kräftig, hell] */
  farben: [string, string];
}

/** Startbestand. Gepflegt werden die Termine über /admin, sobald dort einmal gespeichert wurde, gilt nur noch das. */
export const termine: Termin[] = [
  {
    name: "HomeSession Vol. 5",
    gross: ["Home", "Session"],
    zusatz: "Vol. 5",
    datum: "2026-12-31",
    einlass: "20:00",
    ort: "Darmstadt",
    info: "Die letzte HomeSession, an Silvester mit @pregame.da. 3 Floors, 15 DJs.",
    tickets: "https://www.tickettailor.com/events/label31/2575956",
    farben: ["#ECFF1A", "#FFD0DE"],
  },
];
