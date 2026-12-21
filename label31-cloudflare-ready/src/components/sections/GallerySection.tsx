import { getImageMeta, imgProps } from "@/lib/img";
import { useRef } from "react";
import { m as motion, useScroll, useTransform } from "framer-motion";
import { GALLERY_ROW_BOTTOM, GALLERY_ROW_TOP, type GalleryPhoto } from "@/data/gallery";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { COMMUNITY_DATA } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/** Anzeigebreite = Zeilenhöhe × Seitenverhältnis (Höhen: 136 / 220 / bis 360 px) */
function stripSizes(src: string): string {
  const meta = getImageMeta(src);
  if (!meta) return "300px";
  const ratio = meta.w / meta.h;
  const px = (height: number) => `${Math.round(height * ratio)}px`;
  return `(min-width: 768px) ${px(360)}, (min-width: 640px) ${px(220)}, ${px(136)}`;
}

function StripRow({
  photos,
  xOffset,
}: {
  photos: GalleryPhoto[];
  xOffset: ReturnType<typeof useTransform<number, string>> | undefined;
}) {
  return (
    <motion.div
      style={xOffset ? { x: xOffset } : undefined}
      className="flex w-max gap-3.5 will-change-transform"
    >
      {photos.map((photo) => (
        <figure
          key={photo.id}
          className="group relative m-0 h-[136px] shrink-0 overflow-hidden bg-ink-elevated sm:h-[220px] md:h-[clamp(220px,28vw,360px)]"
        >
          <img
            {...imgProps(photo.imageUrl, stripSizes(photo.imageUrl))}
            alt={photo.alt}
            loading="lazy"
            className="h-full w-auto object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
          />
        </figure>
      ))}
    </motion.div>
  );
}

export function GallerySection() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const topX = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const bottomX = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"]);

  return (
    <section
      ref={ref}
      id="community"
      aria-label="Community"
      className="scroll-mt-16 overflow-hidden pb-[72px] pt-10 md:pb-[clamp(90px,12vw,160px)] md:pt-[clamp(40px,6vw,80px)]"
    >
      <div className="px-gutter pb-8 md:pb-14">
        <SectionHeader
          eyebrow={COMMUNITY_DATA.eyebrow}
          titleLines={COMMUNITY_DATA.titleLines}
          className="mb-6 md:mb-10"
        />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="m-0 max-w-[52ch] text-balance text-base text-bone md:text-lg">
            {COMMUNITY_DATA.text}
          </p>
          <Button asChild variant="outline">
            <a href={COMMUNITY_DATA.ctaUrl} target="_blank" rel="noopener noreferrer">
              {COMMUNITY_DATA.ctaLabel} <span aria-hidden="true">↗</span>
            </a>
          </Button>
        </div>
      </div>

      <div className="space-y-3.5">
        <StripRow
          photos={GALLERY_ROW_TOP}
          xOffset={reducedMotion ? undefined : topX}
        />
        <StripRow
          photos={GALLERY_ROW_BOTTOM}
          xOffset={reducedMotion ? undefined : bottomX}
        />
      </div>
    </section>
  );
}
