import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { BrandEmblem, BrandWordmark } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { getNextEvent, getTicketTarget } from "@/lib/next-event";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { activeIndex, totalChapters, activeChapter, isScrolled } = useActiveSection();
  const reducedMotion = usePrefersReducedMotion();
  const tickets = getTicketTarget(getNextEvent());
  const ticketLinkProps = tickets.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const chapterIndexFormatted = `${String(activeIndex + 1).padStart(2, "0")} / ${String(totalChapters).padStart(2, "0")}`;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-gutter transition-all duration-300",
        isScrolled && !menuOpen
          ? "bg-ink/95 py-3 md:bg-ink/85 md:backdrop-blur-md"
          : "py-4 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[150%] before:bg-gradient-to-b before:from-ink/85 before:via-ink/40 before:to-transparent md:py-5"
      )}
    >
      <a
        href="#top"
        aria-label="LABEL.31 Startseite"
        onClick={() => setMenuOpen(false)}
        className="relative z-50 flex min-h-[44px] items-center gap-2.5 text-bone"
      >
        <BrandEmblem className="h-8 w-8 md:h-[34px] md:w-[34px]" />
        <BrandWordmark className="hidden h-5 w-auto md:block" />
      </a>

      {/* Mobile current section readout */}
      <div className="mr-auto font-mono text-[10px] uppercase leading-[1.3] tracking-[0.12em] text-bone/75 md:hidden">
        <span>{chapterIndexFormatted}</span>
        <strong className="block font-semibold text-bone">
          {activeChapter.label}
        </strong>
      </div>

      {/* Desktop navigation */}
      <nav
        aria-label="Hauptnavigation"
        className="hidden items-center gap-7 md:flex"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group relative py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-bone"
          >
            <span>{item.label}</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-300 ease-expo group-hover:origin-left group-hover:scale-x-100"
            />
          </a>
        ))}
        <Button asChild variant="chrome">
          <a href={tickets.href} {...ticketLinkProps}>
            Tickets <span aria-hidden="true">→</span>
          </a>
        </Button>
      </nav>

      {/* Mobile drawer toggle */}
      <button
        type="button"
        aria-controls="mobile-nav-drawer"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="relative z-50 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-bone/35 bg-ink/80 px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-bone md:hidden"
      >
        {menuOpen ? "SCHLIESSEN" : "MENÜ"}
      </button>

      {/* Mobile full-screen navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 1 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 0 0% 0)", opacity: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 1 }
            }
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col items-center justify-center gap-4 bg-ink px-gutter md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center font-display text-[clamp(44px,12vw,68px)] font-black uppercase leading-none tracking-[0.01em] text-bone transition-colors hover:text-stamp"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <Button asChild variant="chrome">
                <a
                  href={tickets.href}
                  {...ticketLinkProps}
                  onClick={() => setMenuOpen(false)}
                >
                  Tickets <span aria-hidden="true">→</span>
                </a>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
