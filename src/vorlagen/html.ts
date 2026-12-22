const zeichen: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const sicher = (text: string) => text.replace(/[&<>"']/g, (z) => zeichen[z]!);

/** Schwarze oder weiße Schrift, je nachdem was auf der Farbe besser lesbar ist. */
export function schriftAuf(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const k = parseInt(hex.slice(i, i + 2), 16) / 255;
    return k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000" : "#fff";
}
