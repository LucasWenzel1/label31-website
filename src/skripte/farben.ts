/** Liest aus einem Flyer die auffälligste Farbe und eine helle dazu. Null bei Schwarz-Weiß-Bildern, dann bleiben die bisherigen. */
export async function farbenAus(datei: Blob): Promise<[string, string] | null> {
  const bild = new Image();
  bild.src = URL.createObjectURL(datei);
  await bild.decode();
  const flaeche = document.createElement("canvas");
  flaeche.width = flaeche.height = 64;
  const stift = flaeche.getContext("2d", { willReadFrequently: true })!;
  stift.drawImage(bild, 0, 0, 64, 64);
  URL.revokeObjectURL(bild.src);
  return ausPunkten(stift.getImageData(0, 0, 64, 64).data);
}

/** Zählt kräftige Bildpunkte in 24 Farbtönen. Der stärkste Ton gewinnt. */
export function ausPunkten(p: ArrayLike<number>): [string, string] | null {
  const toene = Array.from({ length: 24 }, () => ({ kraft: 0, x: 0, y: 0 }));
  for (let i = 0; i < p.length; i += 4) {
    const [r, g, b] = [p[i]! / 255, p[i + 1]! / 255, p[i + 2]! / 255];
    const hoch = Math.max(r, g, b), spanne = hoch - Math.min(r, g, b);
    if (hoch < 0.3 || spanne < 0.25) continue;
    const ton = (60 * (hoch === r ? (g - b) / spanne : hoch === g ? 2 + (b - r) / spanne : 4 + (r - g) / spanne) + 360) % 360;
    const kraft = spanne * hoch;
    const t = toene[Math.floor(ton / 15) % 24]!;
    t.kraft += kraft;
    t.x += kraft * Math.cos((ton * Math.PI) / 180);
    t.y += kraft * Math.sin((ton * Math.PI) / 180);
  }
  const bester = toene.reduce((a, b) => (b.kraft > a.kraft ? b : a));
  if (bester.kraft < (p.length / 4) * 0.01) return null;
  const ton = ((Math.atan2(bester.y, bester.x) * 180) / Math.PI + 360) % 360;
  return [hsl(ton, 1, 0.62), hsl(ton, 1, 0.9)];
}

function hsl(h: number, s: number, l: number): string {
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}
