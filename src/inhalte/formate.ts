import type { ImageMetadata } from "astro";
import homesession from "../bilder/formate/homesession-crowd.jpg";
import lulu from "../bilder/formate/offlocation-lulu.jpg";
import strasse from "../bilder/fotos/daydrinking-street.jpg";
import wm from "../bilder/formate/wm26-ball.jpg";

export interface Format {
  name: string;
  text: string;
  /** Farbe der Contentsäule aus dem Branding-Deck, nur für den Titel */
  farbe: string;
  bild?: ImageMetadata;
  video?: string;
  alt: string;
}

export const formate: Format[] = [
  {
    name: "HomeSession", farbe: "#AAD672", bild: homesession,
    alt: "Voller Floor bei der HomeSession, an der Wand das LABEL.31-Logo",
    text: "Unsere Hausparty, nur größer. Selbst organisiert, mit eigenen DJs und Gästen auf mehreren Floors.",
  },
  {
    name: "Face 2 Face", farbe: "#FF5CAB", video: "/media/format-face2face.mp4",
    alt: "Gäste tanzen direkt am DJ-Pult",
    text: "Zwei DJs stehen sich gegenüber, ihr steht 360 Grad drumherum. Zuletzt als 360° in der Centralstation.",
  },
  {
    name: "Takeover", farbe: "#FFAB36", alt: "",
    text: "Wir übernehmen für einen Abend einen Club, mit unserer Crew, unserem Sound und unserer Produktion.",
  },
  {
    name: "Lulu", farbe: "#D0ACFF", bild: lulu,
    alt: "Gäste vor dem Eingang, darüber das LABEL.31-Banner",
    text: "Partys an Orten, die keine Clubs sind. Zum Beispiel im alten Galeria Kaufhof in Mainz.",
  },
  {
    name: "Daydrinking", farbe: "#EF8DB0", bild: strasse,
    alt: "Volle Straße beim Daydrinking in Darmstadt",
    text: "Nachmittags draußen, Spritz in der Hand, elektronische Musik dazu.",
  },
  {
    name: "WM26", farbe: "#FFFFFF", bild: wm,
    alt: "DJ-Controller, Fußball und LABEL.31-Trikot auf dem Rasen",
    text: "Fußball gucken, aber mit unserer Musik. Im Sommer 2026 ausprobiert, über 1.000 Leute waren da.",
  },
];
