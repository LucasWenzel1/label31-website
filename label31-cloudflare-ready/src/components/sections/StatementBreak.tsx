import { imgProps } from "@/lib/img";
import { useRef } from "react";
import { m as motion, useScroll, useTransform } from "framer-motion";
import { STATEMENT_BREAK } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

export function StatementBreak() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id="break"
      ref={ref}
      aria-label="Statement"
      className="relative grid h-[clamp(360px,78vh,860px)] place-items-center overflow-hidden text-center"
    >
      <motion.img
        {...imgProps(STATEMENT_BREAK.imageUrl, "100vw")}
        alt=""
        loading="lazy"
        style={reducedMotion ? undefined : { y: imgY }}
        className="absolute -inset-y-[12%] inset-x-0 h-[124%] w-full object-cover will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,8,11,0.25),rgba(7,8,11,0.88))]"
      />
      <p className="relative z-10 m-0 font-display text-[clamp(76px,20vw,230px)] font-black uppercase leading-[0.8] text-bone">
        <span className="block">{STATEMENT_BREAK.lineOne}</span>
        <span className="text-outline-bone block">{STATEMENT_BREAK.lineTwo}</span>
      </p>
    </section>
  );
}
