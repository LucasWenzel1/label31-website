# LABEL.31 Website

Astro-Seite auf Cloudflare Workers. Jeder Push auf `main` geht automatisch live, jeder andere Branch wird vorher als Pull Request geprüft.

## Inhalte ändern

| Was | Wo |
| --- | --- |
| Termine | `src/inhalte/termine.ts` |
| Formate | `src/inhalte/formate.ts` |
| Partner | `src/inhalte/partner.ts` |
| Crew | `src/inhalte/crew.ts` |
| Fotos auf der Discokugel | JPG in `src/bilder/fotos/` legen (höchstens 16), Beschreibung in `src/inhalte/fotos.ts` |

Bilder werden beim Build verkleinert und umgewandelt. Ein JPG mit etwa 1600 px reicht.
Vorbei gegangene Termine nimmt der Worker selbst von der Seite, am nächsten Morgen um 8 Uhr.

## Aufbau

- `src/`: die Seite, wird als fertiges HTML gebaut
- `worker/index.ts`: läuft bei Cloudflare, filtert Termine und verschickt das Kontaktformular
- `wrangler.jsonc`: Cloudflare-Einstellungen
- `src/skripte/discokugel.ts`: die Kugel, WebGL ohne Bibliothek

## Lokal starten

```bash
npm install
npm run dev      # nur die Seite
npm run preview  # mit Worker, wie bei Cloudflare
```

## Kontaktformular

Versand über Cloudflare Email Service von `website@labelthirtyone.com` an `info@labelthirtyone.com`.
Dafür muss die Domain unter Compute > Email Service > Email Sending eingerichtet und die Zieladresse bestätigt sein.
Bis dahin bietet das Formular an, die Nachricht per Mail-App zu schicken.
