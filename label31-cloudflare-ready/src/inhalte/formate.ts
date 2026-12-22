import type { ImageMetadata } from "astro";
import homesession from "../bilder/formate/homesession-crowd.jpg";
import homesessionBooth from "../bilder/fotos/booth-red-light.jpg";
import offlocation from "../bilder/formate/offlocation-lulu.jpg";
import pool from "../bilder/fotos/empty-pool-blue.jpg";
import zinos from "../bilder/formate/daydrinking-zinos.jpg";
import strasse from "../bilder/fotos/daydrinking-street.jpg";
import wm from "../bilder/formate/wm26-ball.jpg";
import f2f from "../bilder/formate/face2face-poster.jpg";

export type FormatId =
  | "homesession" | "face2face" | "takeover" | "offlocation" | "daydrinking" | "wm26";

interface Foto { bild: ImageMetadata; alt: string }

export interface Format {
  id: FormatId;
  name: string;
  text: string;
  /** Farben aus dem Branding-Deck: Fläche, Titel, Text */
  flaeche: string;
  titel: string;
  schrift: string;
  fotos: Foto[];
  video?: { src: string; poster: ImageMetadata; alt: string };
}

export const formate: Format[] = [
  {
    id: "homesession",
    name: "Home Session",
    text: "Unsere Houseparty, nur größer. Zwei Floors, einer mit Party-Classics, einer mit Techno. Selbst organisiert, mit eigenen DJs und Gästen.",
    flaeche: "#60007B", titel: "#AAD672", schrift: "#FFFFFF",
    fotos: [
      { bild: homesession, alt: "Voller Floor bei der HomeSession, an der Wand das LABEL.31-Logo" },
      { bild: homesessionBooth, alt: "DJ-Pult im roten Licht, Gäste stehen drumherum" },
    ],
  },
  {
    id: "face2face",
    name: "Face 2 Face",
    text: "Zwei DJs stehen sich gegenüber, ihr steht im Kreis drumherum. Keine Bühne, 360 Grad, Track gegen Track.",
    flaeche: "#FF2F92", titel: "#FFFFFF", schrift: "#000000",
    fotos: [],
    video: { src: "/media/format-face2face.mp4", poster: f2f, alt: "Gäste tanzen direkt am DJ-Pult" },
  },
  {
    id: "takeover",
    name: "Takeover",
    text: "Wir übernehmen für einen Abend einen Club: unsere DJs, unser Sound, unsere Produktion. Ihr habt einen Laden? Schreibt uns.",
    flaeche: "#FFAB36", titel: "#000000", schrift: "#000000",
    fotos: [],
  },
  {
    id: "offlocation",
    name: "Lulu",
    text: "Unsere Offlocations: Partys an Orten, die keine Clubs sind. Mit Motion waren wir im alten Galeria Kaufhof in Mainz, über 1.200 Leute kamen.",
    flaeche: "#D0ACFF", titel: "#1F3D2B", schrift: "#1F3D2B",
    fotos: [
      { bild: pool, alt: "Leeres Schwimmbecken im blauen Licht, am Ende steht ein DJ-Pult" },
      { bild: offlocation, alt: "Gäste vor dem Eingang, darüber das LABEL.31-Banner" },
    ],
  },
  {
    id: "daydrinking",
    name: "Day Drinking",
    text: "Nachmittags auf der Straße, Spritz in der Hand, elektronische Musik aus den Boxen. Bisher mit Zino's, Bembel with Care und dem Chez Darmstadt.",
    flaeche: "#EF8DB0", titel: "#000000", schrift: "#000000",
    fotos: [
      { bild: strasse, alt: "Volle Straße beim Daydrinking in Darmstadt" },
      { bild: zinos, alt: "Vier Gäste mit Sonnenbrillen vor Zino's" },
    ],
  },
  {
    id: "wm26",
    name: "WM26",
    text: "Fußball gucken, aber mit unserer Musik. Im Sommer 2026 ausprobiert, über 1.000 Leute waren da.",
    flaeche: "#AAD672", titel: "#003600", schrift: "#003600",
    fotos: [{ bild: wm, alt: "DJ-Controller, Fußball und LABEL.31-Trikot auf dem Rasen" }],
  },
];

export const formatVon = (id: FormatId) => formate.find((f) => f.id === id)!;
