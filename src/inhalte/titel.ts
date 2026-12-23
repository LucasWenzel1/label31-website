import type { Termin } from "./termine";

/**
 * Macht aus dem Namen die großen Zeilen, wenn niemand sie von Hand eingetragen hat:
 * "HomeSession Vol. 6" wird zu Home / Session und darunter "Vol. 6".
 */
export function titel(t: Pick<Termin, "name" | "gross" | "zusatz">): { zeilen: string[]; zusatz?: string } {
  if (t.gross?.length) return { zeilen: t.gross, zusatz: t.zusatz };
  const treffer = /^(.+?)[\s,:–-]+((?:vol|part|teil|no|nr)\.?\s*\d+|#\s?\d+|\([^)]{2,18}\))$/i.exec(t.name.trim());
  const rest = treffer?.[1] ?? t.name.trim();
  // "HomeSession" trennen, "LABEL.31" und "DJs" nicht
  const worte = rest.replace(/(\p{Ll}{2})(\p{Lu}\p{Ll})/gu, "$1 $2").split(/\s+/);
  // Kurze Wörter wie "2", "by" oder "im" stehen mit dem nächsten in einer Zeile
  const teile: string[] = [];
  let kurz = "";
  for (const [i, w] of worte.entries()) {
    if (w.length <= 3 && i > 0 && i < worte.length - 1) kurz += `${w} `;
    else { teile.push(kurz + w); kurz = ""; }
  }
  return { zeilen: aufDrei(teile), zusatz: t.zusatz ?? treffer?.[2]?.replace(/^\(|\)$/g, "") };
}

/** Fasst auf höchstens drei Zeilen zusammen, sodass die längste möglichst kurz bleibt. */
function aufDrei(teile: string[]): string[] {
  const zeilen = [...teile];
  while (zeilen.length > 3) {
    let beste = 0;
    for (let i = 1; i < zeilen.length - 1; i++) {
      if (zeilen[i]!.length + zeilen[i + 1]!.length < zeilen[beste]!.length + zeilen[beste + 1]!.length) beste = i;
    }
    zeilen.splice(beste, 2, `${zeilen[beste]} ${zeilen[beste + 1]}`);
  }
  return zeilen;
}

/** Breite je Zeichen in der Titelschrift (em, ausgemessen). Alles andere zählt als .47. */
const BREITE: Record<string, number> = { I: .21, "1": .27, " ": .17, ".": .22, ",": .22, ":": .29, "-": .31, "°": .33, "!": .25, "/": .35, M: .53, W: .68, "&": .6, "#": .59, "@": .75, "%": .7, A: .49, N: .49, "4": .49, K: .48, V: .48, S: .43, E: .41, L: .41, F: .4, "7": .4, Z: .39 };
/** Länge der breitesten Zeile, gerechnet in Durchschnittszeichen (.43em). Daraus wird im CSS die Schriftgröße, damit nie etwas aus dem Bild läuft. */
export function laenge(zeilen: string[]): number {
  const breiten = zeilen.map((z) => [...z.toUpperCase()].reduce((b, c) => b + (BREITE[c] ?? .47), .06) / .43);
  return Math.ceil(Math.max(4, ...breiten) * 100) / 100;
}
