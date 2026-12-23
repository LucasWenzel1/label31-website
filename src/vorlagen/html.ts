const zeichen: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const sicher = (text: string) => text.replace(/[&<>"']/g, (z) => zeichen[z]!);

const werte = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
export function helligkeit(hex: string): number {
  const [r, g, b] = werte(hex).map((w) => {
    const k = w / 255;
    return k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Schwarze oder weiße Schrift, je nachdem was auf der Farbe besser lesbar ist. */
export const schriftAuf = (hex: string) => (helligkeit(hex) > 0.179 ? "#000" : "#fff");

/** Hellt zu dunkle Flyerfarben auf, bis sie auf Schwarz gut lesbar sind (Kontrast mindestens 4,5). */
export function lesbarAufSchwarz(hex: string): string {
  let farbe = hex;
  for (let i = 0; i < 20 && helligkeit(farbe) < 0.18; i++) {
    farbe = `#${werte(farbe).map((w) => Math.round(w + (255 - w) * 0.1).toString(16).padStart(2, "0")).join("")}`;
  }
  return farbe;
}
