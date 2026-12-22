import { sicher } from "./html";

export interface Foto { id: string; alt: string; gross: string; mittel: string; kachel: string }

/** Die ersten 16 Fotos liegen auf der Kugel, alle weiteren stehen in der Liste. */
export function fotoTeile(fotos: Foto[]) {
  return {
    kacheln: JSON.stringify(fotos.slice(0, 16).map((f) => f.kachel)),
    liste: fotos.map((f, i) => `<li><button type="button" data-foto="${i}" aria-label="${sicher(f.alt)}, groß anzeigen"><img src="${sicher(f.mittel)}" alt="${sicher(f.alt)}" loading="lazy" decoding="async"></button></li>`).join(""),
    gross: fotos.map((f) => `<figure hidden><img src="${sicher(f.gross)}" alt="${sicher(f.alt)}" loading="lazy" decoding="async"></figure>`).join(""),
  };
}
