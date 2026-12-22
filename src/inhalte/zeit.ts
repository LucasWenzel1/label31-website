/** Uhrzeit in Darmstadt als echter Zeitpunkt, Sommer- und Winterzeit inklusive. */
export function berlin(datum: string, uhrzeit: string): Date {
  const alsUtc = new Date(`${datum}T${uhrzeit}:00Z`);
  const teile = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Berlin",
    timeZoneName: "longOffset",
  }).formatToParts(alsUtc);
  const offset = teile.find((t) => t.type === "timeZoneName")!.value.replace("GMT", "") || "+00:00";
  return new Date(`${datum}T${uhrzeit}:00${offset}`);
}

/** Ein Termin bleibt bis 8 Uhr am nächsten Morgen auf der Seite. */
export function ende(datum: string): Date {
  const morgen = new Date(`${datum}T12:00:00Z`);
  morgen.setUTCDate(morgen.getUTCDate() + 1);
  return berlin(morgen.toISOString().slice(0, 10), "08:00");
}
