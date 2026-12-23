# LABEL.31 Website

Astro-Seite auf Cloudflare Workers. Jeder Push auf `main` geht automatisch live, jeder andere Branch wird vorher als Pull Request geprüft.

## Termine und Fotos ändern

Auf der Website `/admin` öffnen, mit Passwort anmelden (vergessen: Code an `info@labelthirtyone.com`), ändern, speichern. Line-up, Adresse, weitere Infos, Ticket-Link und „Eintritt frei“ sind optional. Das geht am Handy und ist sofort live, ohne GitHub.

- Der nächste Termin steht automatisch groß auf der Startseite, vergangene verschwinden am Morgen danach um 8 Uhr.
- Neue Fotos landen vorn auf der Discokugel. Sie werden beim Hochladen verkleinert, Standortdaten fallen weg.
- Eine Vorschau (Pull Request) hat eigene Daten. Was dort gespeichert wird, erscheint nicht auf der echten Seite.

## Alles andere

| Was | Wo |
| --- | --- |
| Formate | `src/inhalte/formate.ts` |
| Partner | `src/inhalte/partner.ts` |
| Schriftgrößen und Abstände | oben in `src/stile/global.css` |
| Rechtstexte | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |

## Aufbau

- `src/`: die Seite, wird als fertiges HTML gebaut
- `src/vorlagen/`: HTML für Termine und Fotos, genutzt vom Build und vom Worker
- `worker/`: läuft bei Cloudflare, setzt aktuelle Inhalte ein, verschickt das Formular, betreibt `/admin`
- `wrangler.jsonc`: Cloudflare-Einstellungen. Termine und Anmeldungen liegen in D1 (Tabellen: `datenbank/schema.sql`), Fotos in KV
- `src/skripte/discokugel.ts`: die Kugel, WebGL ohne Bibliothek

## Lokal starten

```bash
npm install
npm run dev      # nur die Seite
npx wrangler d1 execute label31 --local --file datenbank/schema.sql  # einmalig
npm run preview  # mit Worker, wie bei Cloudflare
```

## Mails

Formular und Anmeldecodes gehen über Cloudflare Email Service von `website@mail.labelthirtyone.com` an `info@labelthirtyone.com`.
Die eigene Subdomain hält das normale Postfach (Microsoft 365) aus der Sache raus. Die Zieladresse muss bei Cloudflare bestätigt sein.

## Alte Adressen
`public/_redirects` leitet die Seiten der früheren Squarespace-Seite weiter. `/shop` zeigt vorläufig auf die Startseite und kommt auf `https://shop.labelthirtyone.com`, sobald der Shop öffentlich ist.

## Eventseiten
Jeder Termin aus `/admin` bekommt automatisch `/events/<name>` mit Infos, Line-up, Ort und Tickets. Der Link eignet sich zum Teilen. Nach der Party führt er auf die Startseite.

## Was von selbst passiert
- Pflicht sind nur Name, Datum und Uhrzeit. Ohne Ort steht dort „Darmstadt“. Text, Teaserbild, Line-up und Tickets sind freiwillig, fehlt etwas, fällt der Teil weg.
- Der große Titel entsteht aus dem Namen, die Farben kommen aus dem Teaserbild. Zu dunkle Farben werden aufgehellt.
- Am Morgen nach der Party um 8 Uhr verschwindet der Termin von der Startseite und aus der Sitemap, die Eventseite führt zur Startseite. Nach 30 Tagen löscht ein täglicher Lauf ihn samt Bild.
- `npm run build` prüft das alles mit (`tests/`). Schlägt etwas fehl, geht die neue Version nicht live.
