import { IMAGE_MANIFEST } from "@/data/image-manifest";

/**
 * Liefert src/srcSet/sizes/width/height für ein Bild, das in /public/images als
 * responsive WebP-Variante (…-480.webp, …-800.webp, …) vorliegt.
 * Die Daten-Dateien verweisen weiterhin auf den Basis-Pfad (…jpg) als Schlüssel.
 */
export function getImageMeta(src: string) {
  return IMAGE_MANIFEST[src];
}

export function imgProps(src: string, sizes: string) {
  const meta = IMAGE_MANIFEST[src];
  if (!meta) return { src, sizes };

  const base = src.replace(/\.jpg$/, "");
  const fallbackWidth =
    meta.widths.find((w) => w >= 800) ?? meta.widths[meta.widths.length - 1];

  return {
    src: `${base}-${fallbackWidth}.webp`,
    srcSet: meta.widths.map((w) => `${base}-${w}.webp ${w}w`).join(", "),
    sizes,
    width: meta.w,
    height: meta.h,
    decoding: "async" as const,
  };
}
