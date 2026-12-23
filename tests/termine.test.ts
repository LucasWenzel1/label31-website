import assert from "node:assert/strict";
import { test } from "node:test";
import type { Termin } from "../src/inhalte/termine";
import { titel } from "../src/inhalte/titel";
import { ausPunkten } from "../src/skripte/farben";
import { eventTeile, findeTermin, mitAdressen, terminTeile } from "../src/vorlagen/termine";
import { helligkeit, lesbarAufSchwarz } from "../src/vorlagen/html";
import { ohneAlte, pruefe } from "../worker/inhalt";

const t = (name: string, datum: string, mehr: Partial<Termin> = {}): Termin => ({ name, datum, einlass: "20:00", ort: "Darmstadt", info: "", farben: ["#ECFF1A", "#FFD0DE"], ...mehr });
const um = (s: string) => Date.parse(s);

test("Nach der Party ist der Termin am nächsten Morgen um 8 Uhr überall weg", () => {
  const silvester = [t("HomeSession Vol. 5", "2026-12-31")];
  const vorher = um("2027-01-01T07:59:00+01:00"), nachher = um("2027-01-01T08:01:00+01:00");
  assert.equal(mitAdressen(silvester, vorher).length, 1);
  assert.match(terminTeile(silvester, vorher).held, /HomeSession/);
  assert.equal(mitAdressen(silvester, nachher).length, 0); // Startseite, Sitemap und Eventseite nutzen diese Liste
  assert.doesNotMatch(terminTeile(silvester, nachher).held, /HomeSession/);
  assert.match(terminTeile(silvester, nachher).held, /instagram/); // ohne Termin bleibt die Startseite gefüllt
  const sommer = [t("Daydrinking", "2027-07-10")];
  assert.equal(mitAdressen(sommer, um("2027-07-11T07:59:00+02:00")).length, 1);
  assert.equal(mitAdressen(sommer, um("2027-07-11T08:01:00+02:00")).length, 0);
});

test("Der übernächste Termin rückt von selbst nach", () => {
  const alle = [t("Takeover", "2027-02-20"), t("HomeSession Vol. 5", "2026-12-31")];
  assert.deepEqual(mitAdressen(alle, um("2026-12-30T12:00:00Z")).map((x) => x.seite), ["/events/homesession-vol-5", "/events/takeover"]);
  assert.match(terminTeile(alle, um("2027-01-02T12:00:00Z")).held, /Takeover/);
});

test("Gelöscht wird erst 30 Tage später", () => {
  const alle = [t("A", "2026-12-31")];
  assert.equal(ohneAlte(alle, um("2027-01-30T00:00:00Z")).length, 1);
  assert.equal(ohneAlte(alle, um("2027-02-01T00:00:00Z")).length, 0);
});

test("Großer Titel aus dem Namen", () => {
  const z = (name: string) => { const x = titel({ name }); return [x.zeilen.join("/"), x.zusatz ?? ""]; };
  assert.deepEqual(z("HomeSession Vol. 6"), ["Home/Session", "Vol. 6"]);
  assert.deepEqual(z("Home Session Vol. 5 (NYE Edition)"), ["Home/Session/Vol. 5", "NYE Edition"]);
  assert.deepEqual(z("Face 2 Face"), ["Face/2 Face", ""]);
  assert.deepEqual(z("Takeover"), ["Takeover", ""]);
  assert.deepEqual(z("360° by LABEL.31"), ["360°/by LABEL.31", ""]);
  assert.ok(titel({ name: "Eine sehr lange Nacht mit ganz vielen Freunden im alten Kaufhof" }).zeilen.length <= 3);
  assert.deepEqual(titel({ name: "Egal", gross: ["Von", "Hand"], zusatz: "X" }), { zeilen: ["Von", "Hand"], zusatz: "X" });
});

test("Nur Name, Datum und Uhrzeit reichen, nichts bleibt leer oder undefined", () => {
  const r = pruefe({ stand: 1, fotos: [], termine: [{ name: "Takeover", datum: "2027-02-20", einlass: "21:00", farben: ["#ECFF1A", "#FFD0DE"] }] });
  assert.ok(typeof r !== "string");
  const kommend = mitAdressen(r.termine, um("2027-01-02T12:00:00Z"));
  const e = eventTeile(kommend[0]!, kommend);
  const start = terminTeile([t("Vorher", "2027-01-10"), ...r.termine], um("2027-01-02T12:00:00Z"));
  for (const html of [e.kopf, e.infos, e.daten, e.titel, e.beschreibung, start.held, start.danach]) assert.doesNotMatch(html, /undefined|null|NaN|<p><\/p>|<img/);
  assert.match(e.infos, /Mehr Infos folgen/);
  assert.doesNotMatch(e.kopf, /knopf/);
  assert.match(start.danach, /href="\/events\/takeover"/);
  assert.equal(r.termine[0]!.ort, "Darmstadt");
});

test("Gleiche Namen bekommen eigene Adressen, alte Schreibweisen finden ans Ziel", () => {
  const k = mitAdressen([t("Daydrinking", "2027-05-01"), t("Daydrinking", "2027-06-01"), t("HomeSession Vol. 5", "2027-04-01")], um("2027-01-01T12:00:00Z"));
  assert.deepEqual(k.map((x) => x.seite), ["/events/homesession-vol-5", "/events/daydrinking", "/events/daydrinking-2027-06-01"]);
  assert.equal(findeTermin(k, "/events/home-session-vol-5")?.name, "HomeSession Vol. 5");
  const danach = mitAdressen(k, um("2027-05-10T12:00:00Z"));
  assert.equal(findeTermin(danach, "/events/daydrinking-2027-06-01")?.seite, "/events/daydrinking");
  assert.equal(findeTermin(k, "/events/gibt-es-nicht"), undefined);
});

test("Eingaben werden maskiert", () => {
  const k = mitAdressen([t(`<script>alert("x")</script>`, "2027-05-01", { info: "</script><b>", lineup: ["<i>"], bild: "u-abcdefgh12345678" })], um("2027-01-01T12:00:00Z"));
  const e = eventTeile(k[0]!, k);
  assert.doesNotMatch(e.kopf + e.infos + e.daten, /<script|<\/script|<b>|<i>/);
  const r = pruefe({ stand: 1, fotos: [], termine: [{ ...t("A", "2027-05-01"), bild: "../../x" }] });
  assert.ok(typeof r !== "string" && r.termine[0]!.bild === undefined);
});

test("Farben bleiben auf Schwarz lesbar und kommen aus dem Bild", () => {
  for (const f of ["#000000", "#00008B", "#400000", "#1D1D1D"]) assert.ok(helligkeit(lesbarAufSchwarz(f)) >= 0.18, f);
  assert.equal(lesbarAufSchwarz("#ECFF1A"), "#ECFF1A");
  const flaeche = (r: number, g: number, b: number, n: number) => Array.from({ length: n }, () => [r, g, b, 255]).flat();
  assert.match(ausPunkten([...flaeche(0, 0, 0, 900), ...flaeche(230, 20, 120, 100)])![0], /^#ff/);
  assert.equal(ausPunkten([...flaeche(0, 0, 0, 500), ...flaeche(200, 200, 200, 500)]), null);
});
