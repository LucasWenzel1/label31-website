import { TICKER_ITEMS } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function FormatTicker() {
  const reducedMotion = usePrefersReducedMotion();
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-line bg-ink py-3.5"
    >
      <div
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
      </div>
    </div>
  );
}
