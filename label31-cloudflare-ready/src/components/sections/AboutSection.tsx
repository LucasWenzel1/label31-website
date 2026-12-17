import { imgProps } from "@/lib/img";
import { Fragment, useEffect, useRef, useState } from "react";
import { m as motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { MANIFEST_DATA } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

function ManifestoWord({
  word,
  index,
  total,
  progress,
  reducedMotion,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <>
      <motion.span
        style={reducedMotion ? undefined : { opacity }}
        className="inline-block"
      >
        {word}
      </motion.span>{" "}
    </>
  );
}

function AnimatedStatNumber({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reducedMotion]);

  return (
    <strong
      ref={ref}
      className="mb-1.5 block font-display text-[clamp(44px,5.5vw,80px)] font-black leading-none text-bone tabular-nums"
    >
      {display.toLocaleString("de-DE")}
      {suffix}
    </strong>
  );
}

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.35"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const idx = Math.min(
        MANIFEST_DATA.slides.length - 1,
        Math.max(0, Math.floor(latest * MANIFEST_DATA.slides.length))
      );
      setActiveSlide(idx);
    });
    return unsubscribe;
  }, [scrollYProgress]);

  const words = MANIFEST_DATA.text.split(" ");

  return (
    <section id="about" aria-label="Über uns" className="relative">
      {/* Scroll-driven manifesto (mobile pinned feel, desktop editorial split) */}
      <div
        ref={containerRef}
        className="relative h-[200svh] md:h-auto md:px-gutter md:pt-section"
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-gutter md:static md:grid md:h-auto md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-center md:gap-x-[clamp(32px,5vw,90px)] md:overflow-visible md:px-0">
          {/* Background media on mobile, right column card on desktop */}
          <div className="pointer-events-none absolute inset-0 z-0 opacity-30 grayscale-[30%] md:pointer-events-auto md:relative md:inset-auto md:order-2 md:aspect-[4/5] md:max-h-[76vh] md:w-full md:opacity-100 md:grayscale-0">
            <div className="relative h-full w-full overflow-hidden bg-ink-elevated">
              {MANIFEST_DATA.slides.map((slide, index) => (
                <div
                  key={slide.caption}
                  className={cn(
                    "absolute inset-0 transition-all duration-700 ease-expo",
                    activeSlide === index
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  )}
                >
                  <img
                    {...imgProps(slide.imageUrl, "(min-width: 1024px) 50vw, 100vw")}
                    alt={slide.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3.5 left-4 hidden bg-ink/75 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone md:block">
                    {slide.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 md:order-1">
            <SectionHeader eyebrow={MANIFEST_DATA.eyebrow} className="mb-5 md:mb-8" />

            <p className="m-0 font-display text-[clamp(34px,9.2vw,80px)] font-extrabold uppercase leading-[0.95] text-balance text-bone">
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <ManifestoWord
                    word={word}
                    index={index}
                    total={words.length}
                    progress={scrollYProgress}
                    reducedMotion={reducedMotion}
                  />
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="px-gutter pb-section pt-12 md:pt-20">
        <div className="grid grid-cols-1 gap-8 border-t border-line pt-7 sm:grid-cols-3 md:gap-12">
          {MANIFEST_DATA.stats.map((stat) => (
            <div key={stat.description}>
              <AnimatedStatNumber value={stat.value} suffix={stat.suffix} />
              <p className="m-0 max-w-[40ch] text-fog">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
