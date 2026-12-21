import { m as motion, useScroll, useTransform } from "framer-motion";
import { BrandEmblem } from "@/components/brand/BrandLogo";
import { useActiveSection } from "@/hooks/use-active-section";
import { useFinePointer } from "@/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function ScrollChrome() {
  const { scrollYProgress, scrollY } = useScroll();
  const { hideCornerMark } = useActiveSection();
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const emblemRotation = useTransform(scrollY, (value) => value * 0.35);

  return (
    <>
      {/* Reactive radial color atmosphere */}
      <div
        aria-hidden="true"
        className="l31-ambient-glow pointer-events-none fixed inset-0 -z-10"
      />

      {/* Subtle analog film grain */}
      <div
        aria-hidden="true"
        className={cn(
          "l31-grain pointer-events-none fixed z-30 opacity-[0.07]",
          finePointer ? "-inset-1/2 h-[200%] w-[200%]" : "inset-0 h-full w-full",
          finePointer && !reducedMotion && "animate-grain"
        )}
      />

      {/* Bottom scroll progress tape */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[3px]"
      >
        <motion.div
          className="h-full w-full origin-left bg-stamp"
          style={{ scaleX: scrollYProgress }}
        />
      </div>

      {/* Rotating corner emblem */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { rotate: emblemRotation }}
        className={cn(
          "pointer-events-none fixed bottom-4 right-4 z-30 h-11 w-11 drop-shadow-[0_6px_16px_rgba(0,0,0,0.65)] [@media(hover:none)]:drop-shadow-none transition-opacity duration-300",
          hideCornerMark ? "opacity-0" : "opacity-100"
        )}
      >
        <BrandEmblem chromeGradient className="h-full w-full" />
      </motion.div>
    </>
  );
}
