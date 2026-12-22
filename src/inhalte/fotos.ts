import type { ImageMetadata } from "astro";

/** Alle Fotos aus src/bilder/fotos landen automatisch auf der Discokugel (höchstens 16). */
const dateien = import.meta.glob<{ default: ImageMetadata }>("../bilder/fotos/*.jpg", { eager: true });

const alt: Record<string, string> = {
  "booth-red-light": "DJ-Pult im roten Licht",
  "cdj-hands-closeup": "Hände am DJ-Pult",
  "crowd-hands-up": "Drei aus dem Team mit erhobenen Armen an der Bar",
  "daydrinking-drinks": "Drinks im orangen Licht",
  "daydrinking-street": "Volle Straße beim Daydrinking",
  "discoball-evening-sky": "Discokugeln vor dem Abendhimmel",
  "empty-pool-blue": "Leeres Schwimmbecken im blauen Licht",
  "floor-blue-light": "Voller Floor im blauen Licht",
  "floor-green-laser": "Tanzende Gäste im türkisen Licht",
  "floor-label31-banner": "Gäste unter dem LABEL.31-Banner",
  "floor-pink-light": "Floor im pinken Licht",
  "homesession-dj-booth": "DJ-Pult bei der HomeSession",
  "homesession-wide-overhead": "HomeSession von oben",
  "light-truss-setup": "Aufbau der Lichttraverse",
  "night-crowd": "Gäste draußen in der Nacht",
  "zinos-spritz-bottles": "Flaschen von Zino's im Regal",
};

export const fotos = Object.entries(dateien)
  .map(([pfad, modul]) => {
    const name = pfad.split("/").pop()!.replace(".jpg", "");
    return { bild: modul.default, alt: alt[name] ?? "Foto von einer LABEL.31-Party" };
  })
  .slice(0, 16);
