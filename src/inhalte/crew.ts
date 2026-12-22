import type { ImageMetadata } from "astro";
import traumtherapie from "../bilder/crew/traumtherapie.jpg";
import jdDeew from "../bilder/crew/jd-deew.jpg";
import hajnk from "../bilder/crew/hajnk.jpg";
import zeitspiel from "../bilder/crew/zeitspiel.jpg";

export interface Artist {
  name: string;
  sound: string;
  text: string;
  bild?: ImageMetadata;
  gast?: boolean;
  /** Optional: Link zu SoundCloud, erscheint dann als „Sets hören“ */
  soundcloud?: string;
}

export const crew: Artist[] = [
  { name: "Traumtherapie", sound: "Techno, 150 bis 160 BPM", text: "Harte Kicks, tiefe Bässe. Resident der HomeSession.", bild: traumtherapie },
  { name: "jd.deew.music", sound: "Bouncy Techno, Trance", text: "Aus Frankfurt. Motto: BPM over Feelings.", bild: jdDeew },
  { name: "HAJNK", sound: "Groove Tech House", text: "Viel Percussion, viel Latin. Aus Darmstadt und Frankfurt.", bild: hajnk },
  { name: "Zeitspiel", sound: "Trance, Bounce, Groove", text: "Lange Build-ups, später Drop. Aus Darmstadt.", bild: zeitspiel },
  { name: "Marcigar2000", sound: "Italo Disco, House", text: "Club-Klassiker mit Mittelmeer-Sound.", gast: true },
];
