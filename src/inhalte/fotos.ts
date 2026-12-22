import type { ImageMetadata } from "astro";

/** Alle Fotos aus src/bilder/fotos landen automatisch auf der Discokugel, sortiert nach Dateiname (höchstens 16). */
const dateien = import.meta.glob<{ default: ImageMetadata }>("../bilder/fotos/*.jpg", { eager: true });

const alt: Record<string, string> = {
  "gruppe-homesession": "Sechs Leute Arm in Arm auf der HomeSession",
  "pult-rot": "Gäste rund um das DJ-Pult im roten Licht",
  "floor-blau": "DJ mitten im Publikum, alles in blauem Licht",
  "vier-vor-zinos": "Vier Gäste mit Sonnenbrillen vor Zino's",
  "floor-pink": "Floor in pinkem Nebel",
  "pult-homesession": "Tanzen hinter dem DJ-Pult auf der HomeSession",
  "bar-arme-hoch": "Drei Leute an der Bar, einer reißt die Arme hoch",
  "haende-am-pult": "Hände am DJ-Pult im Gegenlicht",
  "drinks-orange": "Drinks werden im orangen Licht eingeschenkt",
  "homesession-von-oben": "Die HomeSession von oben",
  "discokugel-kopf": "T-Shirt auf einem Ständer mit Discokugel als Kopf",
  "floor-banner": "Gäste unter dem LABEL.31-Banner",
  "strasse-voll": "Volle Straße beim Daydrinking",
  "homesession-floor": "Voller Floor auf der HomeSession",
  "zwei-von-hinten": "Zwei Leute von hinten vor der feiernden Menge",
  "strasse-abend": "Volle Straße in der Abendsonne",
};

export const fotos = Object.entries(dateien)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([pfad, modul]) => {
    const name = pfad.split("/").pop()!.replace(/^\d+-|\.jpg$/g, "");
    return { bild: modul.default, alt: alt[name] ?? "Foto von einer LABEL.31-Party" };
  })
  .slice(0, 16);
