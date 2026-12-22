import type { Termin } from "../src/inhalte/termine";

/** Erfundene Termine, um die Seite mit vollem Programm zu sehen. Nur in Vorschauen unter "/?beispiele". */
export function beispiele(): Termin[] {
  const in_ = (tage: number) => new Date(Date.now() + tage * 864e5).toISOString().slice(0, 10);
  const t = (name: string, tage: number, einlass: string, a: string, b: string, mehr: Partial<Termin> = {}): Termin => ({
    name, gross: name.split(" "), datum: in_(tage), einlass, ort: "Beispieltermin", info: "Beispieltermin", tickets: "https://www.instagram.com/label.thirtyone/", farben: [a, b], ...mehr,
  });
  return [
    t("Face 2 Face", 39, "22:00", "#FF5CAB", "#FFFFFF"),
    t("Takeover", 67, "21:00", "#FFAB36", "#FFFFFF", { ausverkauft: true }),
    t("Daydrinking", 116, "14:00", "#EF8DB0", "#FFFFFF"),
  ];
}
