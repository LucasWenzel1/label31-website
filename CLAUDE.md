# LABEL.31 Website

Aufbau und Inhalte: siehe README. Cloudflare baut aus dem Hauptordner, Projekt nicht in Unterordner verschieben.

## Ablauf
- Nie direkt auf `main` arbeiten: `main` ist live. Branch, Pull Request, nach Freigabe durch Lucas mergen.
- Vor jedem Push `npm run build` ausführen und die Seite bei 390 px und 1440 px ansehen. Rund 90 % der Besucher kommen mit dem Smartphone.

## Bilder
- Keine KI-Bilder und keine Stockfotos. Nur echte Fotos von LABEL.31. Fehlt eins, bleibt die Fläche typografisch.

## Gestaltung (Branding-Deck)
- Jedes Format hat eine vollflächige Farbe aus dem Deck. Titel in Anton, riesig, unten links. Text in Poppins.
- Kein Fast-Schwarz als Grundfläche, keine Mini-Labels über Überschriften, keine Monospace-Schrift, keine Laufschriften, keine Pfeile in Buttons, keine Einblend-Animationen beim Scrollen, keine Verläufe oder Glows als Deko, keine Zähler.
- Discokugel und Kugel-Logo sind das eine wiederkehrende Zeichen.

## Texte
- Kurz, konkret, in Du/Ihr-Form. Orte, Zahlen und Namen statt Superlative. Nichts erfinden.
- Kein „mehr als nur“, keine Dreierketten, keine Gedankenstriche als Effekt.

## Technik
- Kein React und keine Animationsbibliotheken. Erst HTML und CSS, dann wenig eigenes TypeScript.
- Keine Drittanbieter-Aufrufe im Browser. Tracking nur über Cloudflare Zaraz mit Einwilligung.
- Kommt ein Dienst dazu oder weg, Datenschutzerklärung mit anpassen.
