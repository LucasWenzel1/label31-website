import { useEffect, useRef } from "react";
import { m as motion } from "framer-motion";
import logoChromeMark from "@/assets/logo-chrome-mark.webp";
import { BrandWordmark } from "@/components/brand/BrandLogo";
import { MagneticWrapper } from "@/components/common/MagneticLink";
import { Button } from "@/components/ui/button";
import { HERO_DATA } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const saveData =
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData === true;
  const allowVideo = !reducedMotion && !saveData;

  // Video nur abspielen, solange der Hero sichtbar ist (spart Akku und CPU)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !allowVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [allowVideo]);

  return (
    <section
      id="top"
      aria-label="LABEL.31"
      className="relative flex h-[100svh] min-h-[600px] flex-col justify-end overflow-hidden"
    >
      {/* Background aftermovie video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="h-full w-full scale-[1.06] object-cover"
          poster={HERO_DATA.posterUrl}
          preload={allowVideo ? "metadata" : "none"}
          playsInline
          loop
          muted
          autoPlay={allowVideo}
          aria-hidden="true"
        >
          <source src={HERO_DATA.videoUrl} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,11,0.58)_0%,rgba(7,8,11,0.08)_35%,rgba(7,8,11,0.3)_62%,var(--color-ink)_100%)]"
        />
      </div>

      {/* Rotating 3D chrome emblem (tablet/desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-gutter top-[calc(env(safe-area-inset-top,0px)+128px)] z-10 hidden w-[clamp(72px,8.5vw,120px)] [perspective:600px] md:block"
      >
        <img
          src={logoChromeMark}
          alt=""
          loading="eager"
          className={cn(
            "h-auto w-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)] [@media(hover:none)]:drop-shadow-none",
            !reducedMotion && "animate-spin-y"
          )}
        />
      </div>

      {/* Hero typography and CTA */}
      <div className="relative z-10 px-gutter pb-8 md:pb-10">
        <motion.h1
          aria-label="LABEL.31"
          initial={reducedMotion ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="m-0 w-full leading-none"
        >
          <BrandWordmark animatedChrome className="block h-auto w-full" />
        </motion.h1>

        <motion.div
          initial={reducedMotion ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex flex-wrap items-end justify-between gap-5 md:mt-6"
        >
          <p className="m-0 max-w-[44ch] text-balance text-base text-bone md:text-lg">
            {HERO_DATA.subtitle}
          </p>

          <MagneticWrapper>
            <Button asChild variant="outline">
              <a href={HERO_DATA.ctaHref}>
                {HERO_DATA.ctaLabel} <span aria-hidden="true">↓</span>
              </a>
            </Button>
          </MagneticWrapper>
        </motion.div>
      </div>
    </section>
  );
}
