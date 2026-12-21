import { imgProps } from "@/lib/img";
import { useEffect, useRef, useState } from "react";
import { m as motion, useScroll, useTransform } from "framer-motion";
import { MagneticWrapper } from "@/components/common/MagneticLink";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { FORMATS, type FormatItem } from "@/data/formats";
import { FORMATS_HEADER } from "@/data/site";
import { useFinePointer } from "@/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

function FormatCard({
  format,
  isActive = true,
}: {
  format: FormatItem;
  isActive?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    if (!finePointer) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.35 }
      );
      observer.observe(video);
      return () => observer.disconnect();
    }
  }, [finePointer, reducedMotion]);

  const handleMouseEnter = () => {
    if (finePointer && !reducedMotion && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (finePointer && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative flex w-[82vw] max-w-[330px] shrink-0 snap-center flex-col transition-opacity duration-300 lg:w-[min(38vw,480px)] lg:max-w-none",
        !isActive && "opacity-60 lg:opacity-100"
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-elevated">
        {format.mediaType === "video" ? (
          <video
            ref={videoRef}
            src={format.mediaUrl}
            poster={format.posterUrl}
            preload="none"
            playsInline
            loop
            muted
            className="h-full w-full object-cover grayscale transition-all duration-700 ease-expo group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <img
            {...imgProps(format.mediaUrl, "(min-width: 1024px) 480px, 330px")}
            alt={format.alt}
            loading="lazy"
            className="h-full w-full object-cover grayscale transition-all duration-700 ease-expo group-hover:scale-105 group-hover:grayscale-0"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-color opacity-40 [@media(hover:none)]:mix-blend-normal [@media(hover:none)]:opacity-[0.16] transition-opacity duration-500 group-hover:opacity-0"
          style={{ backgroundColor: format.accentColor }}
        />
      </div>

      <h3 className="mt-5 flex items-center gap-3 font-display text-[clamp(36px,4.5vw,64px)] font-black uppercase leading-[0.88] text-bone">
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 rounded-full"
          style={{ backgroundColor: format.accentColor }}
        />
        {format.name}
      </h3>

      <p
        className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em]"
        style={{ color: format.accentColor }}
      >
        {format.tagline}
      </p>

      <p className="mt-2.5 max-w-[44ch] text-[15px] text-fog">
        {format.description}
      </p>
    </article>
  );
}

export function FormatsSection() {
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: desktopContainerRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cardWidth = rail.firstElementChild?.getBoundingClientRect().width ?? 300;
    const idx = Math.round(rail.scrollLeft / (cardWidth + 16));
    setMobileIndex(Math.max(0, Math.min(FORMATS.length, idx)));
  };

  const scrollToMobileSlide = (index: number) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const target = rail.children[index] as HTMLElement | undefined;
    target?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
    setMobileIndex(index);
  };

  return (
    <section id="formate" aria-label="Formate" className="relative scroll-mt-20 md:scroll-mt-24">
      <div className="px-gutter pt-section-tight lg:pt-section">
        <SectionHeader
          eyebrow={FORMATS_HEADER.eyebrow}
          titleLines={FORMATS_HEADER.titleLines}
        />
      </div>

      {/* Mobile & Tablet (< lg): Touch-first horizontal snap rail + accessible dot controls */}
      <div className="pb-16 lg:hidden">
        <div
          ref={mobileRailRef}
          onScroll={handleMobileScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-gutter pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FORMATS.map((format, idx) => (
            <FormatCard
              key={format.id}
              format={format}
              isActive={mobileIndex === idx}
            />
          ))}

          <div className="flex w-[82vw] max-w-[330px] shrink-0 snap-center flex-col items-center justify-center border border-dashed border-line p-8 text-center">
            <p className="mb-6 font-display text-[40px] font-black uppercase leading-[0.85] text-bone">
              {FORMATS_HEADER.endHeadline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <Button asChild variant="outline">
              <a href={FORMATS_HEADER.endCtaHref}>
                {FORMATS_HEADER.endCtaLabel} <span aria-hidden="true">→</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile dots (44px touch target wrapper) */}
        <div
          role="tablist"
          aria-label="Formate Navigation"
          className="mt-2 flex items-center justify-center gap-1"
        >
          {[...FORMATS, { id: "coop", name: "Kooperation" }].map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mobileIndex === idx}
              aria-label={`Zu ${item.name} wechseln`}
              onClick={() => scrollToMobileSlide(idx)}
              className="flex min-h-[44px] min-w-[28px] items-center justify-center px-1"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  mobileIndex === idx ? "w-6 bg-bone" : "w-1.5 bg-line"
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Desktop (lg+): Scroll-driven horizontal sticky showcase */}
      <div
        ref={desktopContainerRef}
        className="hidden lg:block lg:h-[280vh]"
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <motion.div
            style={reducedMotion ? undefined : { x: trackX }}
            className="flex items-stretch gap-8 px-gutter will-change-transform"
          >
            {FORMATS.map((format) => (
              <FormatCard key={format.id} format={format} />
            ))}

            <div className="flex w-[min(36vw,420px)] shrink-0 items-center justify-center border border-dashed border-line p-10 text-center">
              <div>
                <p className="mb-6 font-display text-[clamp(46px,6vw,88px)] font-black uppercase leading-[0.85] text-bone">
                  {FORMATS_HEADER.endHeadline.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <MagneticWrapper>
                  <Button asChild variant="outline">
                    <a href={FORMATS_HEADER.endCtaHref}>
                      {FORMATS_HEADER.endCtaLabel} <span aria-hidden="true">→</span>
                    </a>
                  </Button>
                </MagneticWrapper>
              </div>
            </div>
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute inset-x-gutter bottom-7 h-0.5 bg-line"
          >
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full w-full origin-left bg-bone"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
