# LABEL.31 — Website

Mobile-first Web-App für das elektronische Musikkollektiv **LABEL.31** (Darmstadt), aufgebaut mit Vite, React, TypeScript, Tailwind CSS, shadcn/ui und Framer Motion.

## Projektstruktur

```text
public/
  fonts/               # Lokal eingebundene Variable-Fonts (woff2)
  images/              # Optimierte Bilder für Events, Formate, Artists & Gallery
  media/               # Hero- & Format-Videos (mp4) + Poster
src/
  assets/              # Importierte Brand-Assets (z. B. Chrome-Mark)
  components/
    brand/             # SVG-Logo & Emblem
    common/            # Wiederverwendbare UI-Helfer (SectionHeader, MagneticWrapper)
    consent/           # DSGVO-Cookie-Banner (CookieBanner.tsx)
    layout/            # Navbar, Footer, LegalLayout, ScrollChrome
    sections/          # Einzelne Abschnitte (Hero, About, Events, Formats, Artists, Merch, Contact)
    ui/                # shadcn/ui Basis-Komponenten (Button, Dialog, Switch, Input, Label, Textarea)
  data/                # Zentrale Inhalte – getrennt vom Layout
    events.ts          # Eventliste (Supabase-kompatible Struktur)
    artists.ts         # Crew & Guest-Artists
    formats.ts         # Die 6 Event-Formate
    gallery.ts         # Contact-Sheet-Fotos
    site.ts            # Alle Texte, Navigationspunkte, Stats, Merch- & Kontakt-Copy
    legal.ts           # Impressum-Stammdaten
  hooks/               # React Hooks (usePrefersReducedMotion, useFinePointer, useActiveSection)
  lib/
    config.ts          # Zentrale Konstanten inkl. GTM_ID
    consent.ts         # Google Consent Mode v2 & bedingtes GTM-Loading
    utils.ts           # Hilfsfunktionen (Datum, Countdown, cn)
  pages/               # Routen: /, /impressum, /datenschutz
```

## Inhalte & Events pflegen

Alle Inhalte liegen in `src/data/` und können dort ohne Eingriff in Komponenten angepasst werden:

- **Events (`src/data/events.ts`)**: Neue Termine als Objekt im `EVENTS`-Array ergänzen (`event_date` im Format `YYYY-MM-DD`). Vergangene Termine werden automatisch ausgeblendet. Das Schema (`EventRecord`) entspricht 1:1 einer späteren `events`-Tabelle (z. B. in Supabase).
- **Texte, Stats & Navigation (`src/data/site.ts`)**: Alle Überschriften, Beschreibungen, Zahlen und Links.
- **Artists (`src/data/artists.ts`)**: Crew-Bios, Fakten und optionale `soundcloudUrl`.
- **Formate (`src/data/formats.ts`)** & **Galerie (`src/data/gallery.ts`)**.

## Google Tag Manager (GTM-ID eintragen)

1. Öffne `src/lib/config.ts`.
2. Ersetze den Platzhalter `export const GTM_ID = "GTM-XXXXXXX";` durch deine echte Container-ID (z. B. `"GTM-ABC1234"`).
3. Vor der Einwilligung wird nichts geladen (`Google Consent Mode v2` steht per Default auf `denied`). Erst nach Zustimmung zu **Statistik** und/oder **Marketing** wird GTM injiziert und `gtag("consent", "update", ...)` ausgelöst. GA4 und Meta Pixel werden im GTM-Container verwaltet.

## Entwicklung & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deployment auf Cloudflare Pages

1. Repository auf GitHub anlegen und alle Dateien dieses Ordners hochladen.
2. In **Cloudflare Dashboard → Workers & Pages → Pages → Import an existing Git repository** das Repository verbinden.
3. Build-Einstellungen:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. SPA-Routing für `/impressum` und `/datenschutz` ist bereits über `public/_redirects` eingerichtet.
5. **Kontaktformular einmalig aktivieren:** Nach dem ersten Live-Deploy einmal selbst eine Testnachricht über das Formular absenden und den Bestätigungslink in der Mail von FormSubmit an `info@labelthirtyone.com` anklicken.
