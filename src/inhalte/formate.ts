import type { ImageMetadata } from "astro";
import homesession from "../bilder/formate/homesession.jpg";
import face2face from "../bilder/formate/face2face.jpg";
import takeover from "../bilder/formate/takeover.jpg";
import daydrinking from "../bilder/formate/daydrinking.jpg";

export interface Format {
  name: string;
  text: string;
  /** Farbe der Contentsäule aus dem Branding-Deck, nur für den Titel */
  farbe: string;
  bild: ImageMetadata;
  alt: string;
  /** Welcher Teil vom Foto am Handy zu sehen ist, z. B. "40% 50%" */
  ausschnitt?: string;
  /** Dasselbe für breite Bildschirme */
  ausschnittBreit?: string;
}

export const formate: Format[] = [
  {
    name: "HomeSession", farbe: "#AAD672", bild: homesession,
    alt: "Voller Floor bei der HomeSession, an der Wand das LABEL.31-Logo",
    text: "Unsere Hausparty, nur größer. Selbst organisiert, auf mehreren Floors.",
  },
  {
    name: "Face 2 Face", farbe: "#FF5CAB", bild: face2face, ausschnitt: "38% 50%",
    alt: "Gäste stehen rund um das DJ-Pult, das Bild ist in Bewegung verwischt",
    text: "Zwei DJs stehen sich gegenüber, ihr steht 360 Grad drumherum. Zuletzt in der Centralstation.",
  },
  {
    name: "Takeover", farbe: "#FFAB36", bild: takeover,
    alt: "Gäste vor dem Eingang, darüber das LABEL.31-Banner",
    text: "Wir übernehmen für einen Abend einen Laden, mit unserem Sound und unserer Produktion.",
  },
  {
    name: "Daydrinking", farbe: "#EF8DB0", bild: daydrinking, ausschnitt: "52% 30%", ausschnittBreit: "22% 50%",
    alt: "Sechs Leute beim Daydrinking, einer zeigt in die Kamera",
    text: "Nachmittags draußen, Spritz in der Hand, Musik dazu. Unser Get-together für die ganze Community.",
  },
];
