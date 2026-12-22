import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import type { Foto } from "../vorlagen/fotos";

/** Startbestand der Discokugel. Neue Fotos kommen über /admin dazu, nicht hier. */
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

export const startFotos = (): Promise<Foto[]> =>
  Promise.all(
    Object.entries(dateien)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(async ([pfad, modul]) => {
        const id = pfad.split("/").pop()!.replace(/^\d+-|\.jpg$/g, "");
        const src = modul.default;
        const [gross, mittel, kachel] = await Promise.all([
          getImage({ src, width: Math.round(Math.min(1, 1600 / src.height, 1600 / src.width) * src.width), format: "webp", quality: 70 }),
          getImage({ src, width: 640, format: "webp", quality: 62 }),
          getImage({ src, width: 256, height: 256, fit: "cover", format: "webp", quality: 60 }),
        ]);
        return { id, alt: alt[id] ?? "Foto von einer LABEL.31-Party", gross: gross.src, mittel: mittel.src, kachel: kachel.src };
      }),
  );
