# LABEL.31 Website

Aufbau und Inhalte: siehe README. Cloudflare baut aus dem Hauptordner, Projekt nicht in Unterordner verschieben.

## Ablauf
- Nie direkt auf `main` arbeiten: `main` ist live. Branch, Pull Request, nach Freigabe durch Lucas mergen.
- Vor jedem Push `npm run build` ausführen und die Seite bei 390 px und 1440 px ansehen. Rund 90 % der Besucher kommen mit dem Smartphone.

## Bilder
- Keine KI-Bilder und keine Stockfotos. Nur echte Fotos von LABEL.31. Fehlt eins, bleibt die Fläche typografisch.

## Gestaltung (Instagram, aktuelle Flyer, Branding-Deck)
- Rund 80 % der mobilen Besucher kommen aus dem Instagram-Browser. Immer bei 390 x 664 px prüfen, nichts verwenden, was dort nicht sicher läuft.
- Die nächste Party ist der erste Bildschirm, in den zwei Farben ihres Flyers. Danach bleibt sie als Ticket-Leiste unten.
- Roter Faden: Die Seite erzählt in dieser Reihenfolge: nächste Party, weitere Termine, „Das sind wir“ (Satz mit Fotowurf), „Das machen wir“ (Foto über den ganzen Bildschirm, dann die Formate), „Das seid ihr“ (Discokugel), „Folg uns“ (Instagram), „Mach was mit uns“ (Partner), „Schreib uns“. Neue Inhalte gehören in einen dieser Schritte, nicht als loser Block dazwischen.
- Die Flyerfarbe der nächsten Party (`--a`) zieht sich durch alle Buttons, den Banner und die Ticket-Leiste. Alle Bereiche sind schwarz, keine grauen oder weißen Flächen. Instagram ist der wichtigste Kanal und hat einen eigenen Block, nicht im Footer.
- Footer: nur Impressum, Datenschutz und Cookie-Einstellungen.
- Bei den Formaten stehen Titel und Text oben, weil sich die nächste Fläche von unten drüberschiebt.
- Formate sind HomeSession, Face 2 Face, Takeover und Daydrinking. WM26 nur als Zahl nebenbei, Lulu gar nicht.
- Kein DJ-Booking und keine Crew-Liste. LABEL.31 vermittelt keine DJs, sondern gibt lokalen Artists auf den eigenen Partys eine Bühne.
- Basis ist reines Schwarz mit echten Clubfotos. Das Logo steht nur im Kopf, Kugel 1,75-mal so hoch wie der Schriftzug, ein Chromverlauf läuft langsam durch beide. Die Discokugel bleibt eine reine Fotokugel. Farbe kommt vom Flyer, vom Licht in den Fotos und aus den Titeln der Formate.
- Schriftgrößen und Abstände nur über die Variablen in `src/stile/global.css`: `titel-1` für Bereiche, `titel-2` für Formate und Unterseiten, `titel-3` für Listen, `--abschnitt` und `--luft` für Abstände. Keine Einzelwerte.
- Nie zwei Überschriften direkt untereinander, dazwischen gehört ein Foto. Formate sind kleiner als die Bereichstitel.
- Text steht bündig unter seiner Überschrift. Mehrzeilige Titel mit Umlauten brauchen mindestens `line-height: 1.04`, sonst überlagern sich die Zeilen.
- Weitere Termine klappen auf Antippen auf (Line-up, Ort, Infos). Ticket-Button nur mit Ticket-Link und immer sichtbar, sonst „Eintritt frei“, wenn angehakt.
- Cookie-Banner: mittig, Hintergrund abgedunkelt, Wahl nötig. Ablehnen und Akzeptieren bleiben gleich groß und gleich auffällig, Impressum und Datenschutz ohne Wahl lesbar.
- Mehrere Termine ansehen: in der Vorschau `/?beispiele` öffnen. Die Beispiele gibt es nur dort (`BEISPIELE` in `wrangler.jsonc`), nie live.
- Titel in Barlow Condensed Black Italic, Text in Poppins.
- Keine Mini-Labels über Überschriften, keine Monospace-Schrift, keine Laufschriften, keine Pfeile in Buttons, keine Einblend-Animationen beim Scrollen, keine Glows, keine Zähler, keine Karten mit Rahmen.

## Texte
- Kurz, konkret, in Du/Ihr-Form. Orte, Zahlen und Namen statt Superlative. Nichts erfinden.
- Kein „mehr als nur“, keine Dreierketten, keine Gedankenstriche als Effekt.

## Technik
- Termine und Fotos gehören in `/admin`, nicht ins Repo. Die Dateien `termine.ts` und `src/bilder/fotos` sind nur der Startbestand.
- Alles, was aus `/admin` kommt, vor der Ausgabe mit `sicher()` maskieren und in `pruefe()` prüfen.
- Kein React und keine Animationsbibliotheken. Erst HTML und CSS, dann wenig eigenes TypeScript.
- Keine Drittanbieter-Aufrufe im Browser. Tracking nur mit Einwilligung: Google Analytics über Cloudflare Zaraz, Cloudflare Web Analytics als Skript aus `banner.ts` (in Cloudflare steht es deshalb auf „Enable with JS Snippet installation“). Der Banner ist unser eigener (`src/skripte/banner.ts`), das Fenster von Zaraz bleibt zu. Kommt ein Tool mit neuem Zweck dazu (z. B. Meta-Pixel), braucht der Banner eine Auswahl je Zweck.
- Kommt ein Dienst dazu oder weg, Datenschutzerklärung mit anpassen.
- `"cache"` in `wrangler.jsonc` nicht einschalten: Im kostenlosen Tarif zählt dann jedes Bild gegen die 100.000 Anfragen am Tag. Termine und Fotoliste speichert `schnelleZeile()` zwischen.
- Jeder kommende Termin hat automatisch eine eigene Seite unter `/events/<name>` (Hülle `src/pages/event.astro`, gefüllt vom Worker). Sie ist auf der Startseite verlinkt und steht in der Sitemap. Nach der Party leitet sie auf die Startseite, es bleiben keine alten Events stehen. Weitere Unterseiten nur, wenn sie niemand pflegen muss.
- Pflege muss minimal bleiben: Pflicht sind nur Name, Datum und Uhrzeit. Alles andere ist freiwillig und die Seite muss ohne es fertig aussehen. Neue Felder nie als Pflicht, lieber ableiten (Titel aus dem Namen in `titel.ts`, Farben aus dem Teaserbild in `farben.ts`). Dazu gehört immer ein Test in `tests/`.
