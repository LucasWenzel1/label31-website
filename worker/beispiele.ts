import type { Termin } from "../src/inhalte/termine";

/** Erfundene Termine, um die Seite mit vollem Programm zu sehen. Nur in Vorschauen unter "/?beispiele". */
export function mitBeispielen([erster, ...rest]: Termin[]): Termin[] {
  const in_ = (tage: number) => new Date(Date.now() + tage * 864e5).toISOString().slice(0, 10);
  const t = (name: string, tage: number, einlass: string, a: string, b: string, mehr: Partial<Termin> = {}): Termin => ({
    name, gross: name.split(" "), datum: in_(tage), einlass, ort: "Beispiel-Location", info: "Beispieltermin, nur zur Ansicht.", tickets: "https://www.instagram.com/label.thirtyone/", farben: [a, b], ...mehr,
  });
  const naechste = erster && [{ ...erster, lineup: ["Beispiel-Act eins", "Beispiel-Act zwei"], details: "Beispieltext: So sehen Line-up und Infos zur nächsten Party aus." }];
  return [
    ...(naechste ?? []), ...rest,
    t("Face 2 Face", 39, "22:00", "#FF5CAB", "#FFFFFF", { adresse: "Beispielstraße 31, Darmstadt", lineup: ["Act eins b2b Act zwei", "Act drei b2b Act vier", "Act fünf"], details: "Hier steht alles, was ihr im Pflegebereich unter „Weitere Infos“ eintragt, zum Beispiel Timetable, Einlass oder Garderobe." }),
    t("Takeover", 67, "21:00", "#FFAB36", "#FFFFFF", { ausverkauft: true }),
    t("Daydrinking", 116, "14:00", "#EF8DB0", "#FFFFFF", { tickets: undefined, frei: true, adresse: "Beispielplatz 1, Darmstadt" }),
  ];
}
