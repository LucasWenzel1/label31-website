/**
 * Zentrale Konfiguration für Tracking & Rechtliches.
 *
 * WICHTIG FÜR GOOGLE TAG MANAGER (GTM):
 * Ersetze "GTM-XXXXXXX" durch deine echte Container-ID (z. B. "GTM-ABC1234"),
 * sobald Google Analytics 4 und das Meta-Pixel im GTM eingerichtet sind.
 * Solange hier der Platzhalter "GTM-XXXXXXX" steht, wird kein fehlerhafter
 * Request an googletagmanager.com abgesetzt (keine Konsolenfehler).
 */
export const GTM_ID = "GTM-XXXXXXX";

export const CONSENT_STORAGE_KEY = "l31_consent";

export const SITE_CONFIG = {
  brandName: "LABEL.31",
  tagline: "Electronic Music Collective aus Darmstadt",
  city: "Darmstadt",
  email: "info@labelthirtyone.com",
  instagramUrl: "https://www.instagram.com/label.thirtyone/",
  instagramHandle: "@label.thirtyone",
} as const;
