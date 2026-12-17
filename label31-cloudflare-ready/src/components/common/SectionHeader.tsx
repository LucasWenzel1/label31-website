import { m as motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

interface SectionHeaderProps {
  eyebrow: string;
  titleLines?: readonly string[];
  aside?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  titleLines,
  aside,
  className,
}: SectionHeaderProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      className={cn(
        "mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-16 md:gap-6",
        className
      )}
    >
      <div>
        <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fog md:mb-4">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-stamp"
          />
          <span>{eyebrow}</span>
        </div>

        {titleLines && titleLines.length > 0 && (
          <h2 className="font-display text-[clamp(48px,11.5vw,160px)] font-black uppercase leading-[0.85] tracking-[-0.005em] text-bone">
            {titleLines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.65,
                    delay: reducedMotion ? 0 : index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
        )}
      </div>

      {aside && <div className="min-w-0">{aside}</div>}
    </div>
  );
}
