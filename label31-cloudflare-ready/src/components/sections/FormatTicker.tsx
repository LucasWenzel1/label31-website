import { m as motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { TICKER_ITEMS } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function FormatTicker() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 260,
  });
  const skewX = useTransform(smoothVelocity, [-2000, 2000], [10, -10]);

  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-line bg-ink py-3.5"
    >
      <motion.div
        style={reducedMotion ? undefined : { skewX }}
        className={cn(
          "inline-flex w-max gap-9 will-change-transform",
          !reducedMotion && "animate-marquee"
        )}
      >
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-9 font-display text-[clamp(22px,3vw,34px)] font-extrabold uppercase tracking-[0.02em] text-bone"
          >
            {item}
            <span className="h-3 w-3 rounded-full border-[1.5px] border-bone" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
