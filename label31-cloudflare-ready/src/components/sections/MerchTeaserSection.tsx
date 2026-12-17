import { m as motion } from "framer-motion";
import { MagneticWrapper } from "@/components/common/MagneticLink";
import { Button } from "@/components/ui/button";
import { MERCH_TEASER } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

export function MerchTeaserSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="merch"
      aria-label="Merchandise Teaser"
      className="scroll-mt-20 px-gutter pb-section pt-0 md:scroll-mt-24"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden border border-line bg-ink-elevated p-6 sm:p-10 md:p-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-bone/25 [mask:conic-gradient(at_18px_18px,transparent_75%,#000_0)_0_0/calc(100%-18px)_calc(100%-18px)]"
        />

        <div className="relative z-10 grid grid-cols-1 items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-fog">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-stamp" />
                {MERCH_TEASER.eyebrow}
              </span>
              <span className="border border-format-wm26/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-format-wm26">
                {MERCH_TEASER.badge}
              </span>
            </div>

            <h2 className="m-0 font-display text-[clamp(44px,8vw,108px)] font-black uppercase leading-[0.86] text-bone">
              {MERCH_TEASER.title}
            </h2>

            <p className="mt-4 max-w-[54ch] text-fog">
              {MERCH_TEASER.description}
            </p>
          </div>

          <MagneticWrapper>
            <Button asChild variant="outline">
              <a
                href={MERCH_TEASER.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {MERCH_TEASER.ctaLabel} <span aria-hidden="true">→</span>
              </a>
            </Button>
          </MagneticWrapper>
        </div>
      </motion.div>
    </section>
  );
}
