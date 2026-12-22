import type { Termin } from "../inhalte/termine";
import type { Foto } from "../vorlagen/fotos";

interface Antwort { stand: number; termine: Termin[]; bilder: Foto[]; fehler?: string }

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const vorlage = $("termin-vorlage") as unknown as HTMLTemplateElement;
let stand = 0;
let fotos: Pick<Foto, "id" | "alt" | "kachel">[] = [];
let offen = false;

class Abgemeldet extends Error {}

async function hole<T = Antwort>(pfad: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`/api/admin/${pfad}`, init).catch(() => null);
  if (!r) throw new Error("Keine Verbindung. Deine Änderungen sind noch da, versuch es gleich noch mal.");
  const daten = (await r.json().catch(() => ({}))) as { fehler?: string };
  if (r.status === 401 && pfad !== "anmelden") throw new Abgemeldet(daten.fehler);
  if (!r.ok) throw new Error(daten.fehler ?? "Das hat nicht geklappt. Versuch es noch mal.");
  return daten as T;
}

/** Führt etwas aus, sperrt solange den Knopf und zeigt Fehler oben an. */
async function mit(knopf: HTMLButtonElement | null, tu: () => Promise<void>) {
  $("meldung").textContent = "";
  if (knopf) knopf.disabled = true;
  try { await tu(); }
  catch (e) {
    if (e instanceof Abgemeldet && !offen) zeigeAnmeldung();
    else if (e instanceof Abgemeldet) $("meldung").textContent = "Du bist abgemeldet. Melde dich in einem neuen Tab an und speichere dann hier.";
    else $("meldung").textContent = (e as Error).message;
  } finally { if (knopf) knopf.disabled = false; }
}

function geaendert(ja: boolean, text = ja ? "Noch nicht gespeichert" : "Alles gespeichert") {
  offen = ja;
  $("stand").textContent = text;
  $<HTMLButtonElement>("speichern").disabled = !ja;
}

function zeigeAnmeldung() {
  $("anmeldung").hidden = false;
  $("einrichtung").hidden = true;
  $("bereich").hidden = $("fuss").hidden = $("abmelden").hidden = true;
}

function zeige(d: Antwort) {
  stand = d.stand;
  fotos = d.bilder;
  $("termine").replaceChildren(...[...d.termine].sort((a, b) => a.datum.localeCompare(b.datum)).map((t) => terminFeld(t)));
  zeigeFotos();
  $("anmeldung").hidden = $("einrichtung").hidden = true;
  $("bereich").hidden = $("fuss").hidden = $("abmelden").hidden = false;
  geaendert(false);
}

type Eingabe = HTMLInputElement | HTMLTextAreaElement;
const feld = (el: Element, name: string) => el.querySelector<Eingabe>(`[data-feld="${name}"]`)!;

function terminFeld(t: Termin): HTMLElement {
  const el = (vorlage.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLDetailsElement;
  for (const n of ["name", "zusatz", "datum", "einlass", "ort", "adresse", "info", "details", "tickets"] as const) feld(el, n).value = t[n] ?? "";
  feld(el, "gross").value = t.gross.join("\n");
  feld(el, "lineup").value = (t.lineup ?? []).join("\n");
  (feld(el, "frei") as HTMLInputElement).checked = !!t.frei;
  feld(el, "farbe0").value = t.farben[0];
  feld(el, "farbe1").value = t.farben[1];
  (feld(el, "ausverkauft") as HTMLInputElement).checked = !!t.ausverkauft;
  const uebersicht = () => {
    const [j, m, tag] = feld(el, "datum").value.split("-");
    el.querySelector(".uebersicht")!.textContent = `${tag ? `${tag}.${m}.${j}` : "Ohne Datum"}, ${feld(el, "name").value || "Neuer Termin"}`;
  };
  uebersicht();
  el.addEventListener("input", () => { uebersicht(); geaendert(true); });
  el.querySelector(".loeschen")!.addEventListener("click", () => {
    if (confirm("Diesen Termin löschen?")) { el.remove(); geaendert(true); }
  });
  return el;
}

const leseTermin = (el: Element): Termin => ({
  name: feld(el, "name").value,
  gross: feld(el, "gross").value.split("\n"),
  zusatz: feld(el, "zusatz").value,
  datum: feld(el, "datum").value,
  einlass: feld(el, "einlass").value,
  ort: feld(el, "ort").value,
  adresse: feld(el, "adresse").value,
  info: feld(el, "info").value,
  details: feld(el, "details").value,
  lineup: feld(el, "lineup").value.split("\n"),
  frei: (feld(el, "frei") as HTMLInputElement).checked,
  tickets: feld(el, "tickets").value,
  farben: [feld(el, "farbe0").value, feld(el, "farbe1").value],
  ausverkauft: (feld(el, "ausverkauft") as HTMLInputElement).checked,
});

function zeigeFotos() {
  $("fotos").replaceChildren(...fotos.map((f, i) => {
    const li = document.createElement("li");
    const bild = Object.assign(new Image(), { src: f.kachel, alt: "", loading: "lazy" });
    const text = Object.assign(document.createElement("input"), { value: f.alt, maxLength: 160 });
    text.setAttribute("aria-label", `Beschreibung von Foto ${i + 1}`);
    text.addEventListener("input", () => { f.alt = text.value; geaendert(true); });
    const knopf = (name: string, tu: () => void) => {
      const k = Object.assign(document.createElement("button"), { type: "button", className: "link", textContent: name });
      k.addEventListener("click", tu);
      return k;
    };
    const vor = knopf("Nach vorn", () => { fotos = [f, ...fotos.filter((x) => x !== f)]; zeigeFotos(); geaendert(true); });
    vor.disabled = i === 0;
    const reihe = document.createElement("div");
    reihe.append(vor, knopf("Löschen", () => {
      if (confirm("Dieses Foto löschen?")) { fotos = fotos.filter((x) => x !== f); zeigeFotos(); geaendert(true); }
    }));
    li.append(bild, text, reihe);
    return li;
  }));
}

/** Verkleinert im Browser. Dabei fallen auch Standort und Kameradaten aus dem Foto weg. */
async function verkleinere(datei: File): Promise<FormData> {
  const quelle = new Image();
  quelle.src = URL.createObjectURL(datei);
  try { await quelle.decode(); }
  catch { throw new Error(`„${datei.name}“ kann dieser Browser nicht öffnen. Nimm ein JPG oder PNG.`); }
  const { naturalWidth: b, naturalHeight: h } = quelle;
  const form = new FormData();
  for (const [name, kante, quadrat, guete] of [["gross", 1600, false, 0.8], ["mittel", 800, false, 0.74], ["kachel", 256, true, 0.7]] as const) {
    const flaeche = document.createElement("canvas");
    const stift = flaeche.getContext("2d")!;
    if (quadrat) {
      const s = Math.min(b, h);
      flaeche.width = flaeche.height = kante;
      stift.drawImage(quelle, (b - s) / 2, (h - s) / 2, s, s, 0, 0, kante, kante);
    } else {
      const m = Math.min(1, kante / Math.max(b, h));
      flaeche.width = Math.round(b * m);
      flaeche.height = Math.round(h * m);
      stift.drawImage(quelle, 0, 0, flaeche.width, flaeche.height);
    }
    const blob = await new Promise<Blob | null>((f) => flaeche.toBlob(f, "image/jpeg", guete));
    if (!blob) throw new Error("Das Foto konnte nicht verkleinert werden.");
    form.set(name, blob, `${name}.jpg`);
  }
  URL.revokeObjectURL(quelle.src);
  return form;
}

$("code-holen").addEventListener("submit", (e) => {
  e.preventDefault();
  void mit((e as SubmitEvent).submitter as HTMLButtonElement, async () => {
    await hole("code", { method: "POST" });
    $("code-eingeben").hidden = false;
    $("code-eingeben").querySelector("input")!.focus();
  });
});
$("code-eingeben").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = new FormData(e.target as HTMLFormElement).get("code");
  void mit((e as SubmitEvent).submitter as HTMLButtonElement, async () => {
    await hole("anmelden", { method: "POST", body: JSON.stringify({ code }) });
    zeige(await hole("inhalt"));
  });
});

const passwortForm = (id: string, pfad: string, mehr: () => object, danach: () => Promise<void>) =>
  $(id).addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    void mit((e as SubmitEvent).submitter as HTMLButtonElement, async () => {
      await hole(pfad, { method: "POST", body: JSON.stringify({ passwort: new FormData(form).get("passwort"), ...mehr() }) });
      form.reset();
      await danach();
    });
  });
const einmal = /^#einrichten=([a-z0-9]{40})$/.exec(location.hash)?.[1];
const lade = async () => zeige(await hole("inhalt"));
passwortForm("mit-passwort", "anmelden", () => ({}), lade);
passwortForm("passwort-einrichten", "einrichten", () => ({ token: einmal }), async () => { history.replaceState(null, "", "/admin"); await lade(); });
passwortForm("passwort-aendern", "passwort", () => ({}), async () => { $("stand").textContent = "Passwort geändert"; });

$("abmelden").addEventListener("click", () => void mit(null, async () => { await hole("abmelden", { method: "POST" }); geaendert(false); location.reload(); }));

$("termin-neu").addEventListener("click", () => {
  const el = terminFeld({ name: "", gross: [], datum: "", einlass: "20:00", ort: "Darmstadt", info: "", tickets: "", farben: ["#ECFF1A", "#FFD0DE"] }) as HTMLDetailsElement;
  el.open = true;
  $("termine").prepend(el);
  feld(el, "name").focus();
  geaendert(true);
});

$("foto-wahl").addEventListener("change", (e) => {
  const wahl = e.target as HTMLInputElement;
  const dateien = [...(wahl.files ?? [])];
  void mit(null, async () => {
    for (const [i, datei] of dateien.entries()) {
      $("stand").textContent = `Foto ${i + 1} von ${dateien.length} wird hochgeladen`;
      const form = await verkleinere(datei);
      const kachel = URL.createObjectURL(form.get("kachel") as File);
      const { id } = await hole<{ id: string }>("foto", { method: "POST", body: form });
      fotos = [{ id, alt: "", kachel }, ...fotos];
      zeigeFotos();
      geaendert(true);
    }
  }).then(() => { wahl.value = ""; if (offen) geaendert(true); });
});

$("speichern").addEventListener("click", (e) => void mit(e.currentTarget as HTMLButtonElement, async () => {
  const d = await hole("inhalt", {
    method: "PUT",
    body: JSON.stringify({ stand, termine: [...document.querySelectorAll(".termin")].map(leseTermin), fotos: fotos.map(({ id, alt }) => ({ id, alt })) }),
  });
  zeige(d);
  geaendert(false, "Gespeichert und live");
}).then(() => { $<HTMLButtonElement>("speichern").disabled = !offen; }));

addEventListener("beforeunload", (e) => { if (offen) e.preventDefault(); });

if (einmal) $("einrichtung").hidden = false;
else void mit(null, lade);
