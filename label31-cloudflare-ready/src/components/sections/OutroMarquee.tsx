import { OUTRO_TEXT } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function OutroMarquee() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-t border-line py-[clamp(28px,4vw,56px)]"
    >
      <div
        className={cn(
          "inline-block whitespace-nowrap font-display text-[clamp(72px,13vw,220px)] font-black uppercase leading-[0.9]",
          !reducedMotion && "animate-marquee-slow"
        )}
      >
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>
            <span className="text-outline-bone">{OUTRO_TEXT}</span>
            <span className="px-[0.25em] text-stamp">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
