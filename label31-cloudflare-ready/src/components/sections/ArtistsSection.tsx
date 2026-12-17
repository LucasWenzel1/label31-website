import { imgProps } from "@/lib/img";
import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { ARTISTS, type ArtistItem } from "@/data/artists";
import { ARTISTS_HEADER } from "@/data/site";
import { useFinePointer } from "@/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

function ArtistRow({
  artist,
  isOpen,
  onToggle,
}: {
  artist: ArtistItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const panelId = `artist-panel-${artist.id}`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setGlowPos((prev) => ({ ...prev, active: false }))}
      className="group relative overflow-hidden border-b border-line"
    >
      {/* Pointer spotlight glow (desktop fine pointer) */}
      {finePointer && !reducedMotion && (
        <span
          aria-hidden="true"
          style={{
            left: glowPos.x,
            top: glowPos.y,
            background: `radial-gradient(circle, ${artist.accentColor}, transparent 65%)`,
          }}
          className={cn(
            "pointer-events-none absolute z-0 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[30px] mix-blend-screen transition-opacity duration-500",
            glowPos.active ? "opacity-25" : "opacity-0"
          )}
        />
      )}

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="relative z-10 grid min-h-[68px] w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stamp md:gap-5 md:py-7"
      >
        <span className="relative inline-block min-w-0 font-display text-[clamp(36px,9.5vw,144px)] font-black uppercase leading-[0.85] tracking-[-0.005em] text-bone [overflow-wrap:anywhere]">
          {artist.name}
          <span
            aria-hidden="true"
            style={{ color: artist.accentTextColor }}
            className={cn(
              "pointer-events-none absolute inset-0 transition-[clip-path] duration-700 ease-expo",
              isOpen
                ? "[clip-path:inset(0_0_0_0)]"
                : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
            )}
          >
            {artist.name}
          </span>
        </span>

        <span className="contents md:grid md:justify-items-end md:gap-1.5 md:text-right">
          {artist.genreLabel && (
            <span className="col-start-1 row-start-2 font-mono text-[10px] uppercase tracking-[0.12em] text-fog md:col-auto md:row-auto md:text-[11px]">
              {artist.genreLabel}
            </span>
          )}
          {artist.badge && (
            <span
              className="col-start-1 row-start-2 w-fit border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] md:col-auto md:row-auto"
              style={{
                borderColor: artist.accentColor,
                color: artist.accentTextColor,
              }}
            >
              {artist.badge}
            </span>
          )}
          <span
            aria-hidden="true"
            style={
              isOpen
                ? {
                    backgroundColor: artist.accentColor,
                    borderColor: artist.accentColor,
                  }
                : undefined
            }
            className={cn(
              "relative col-start-2 row-span-2 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-500 ease-expo md:col-auto md:row-auto md:h-9 md:w-9",
              isOpen && "rotate-45"
            )}
          >
            <span className="absolute h-[1.5px] w-3 bg-bone" />
            <span className="absolute h-3 w-[1.5px] bg-bone" />
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={artist.name}
            initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={
              reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }
            }
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                "grid grid-cols-1 gap-6 pb-9 pt-2 md:gap-12",
                artist.imageUrl
                  ? "md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.1fr)_minmax(0,1fr)]"
                  : "md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
              )}
            >
              {artist.imageUrl && (
                <div className="aspect-[4/3] overflow-hidden bg-ink-elevated md:aspect-auto md:max-w-[340px]">
                  <img
                    {...imgProps(artist.imageUrl, "(min-width: 768px) 340px, 100vw")}
                    alt={artist.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_30%]"
                  />
                </div>
              )}

              <div>
                {artist.bio.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-4 max-w-[58ch] text-base text-bone md:text-[18px]"
                  >
                    {paragraph}
                  </p>
                ))}

                {artist.soundcloudUrl ? (
                  <Button asChild variant="outline" className="mt-2">
                    <a
                      href={artist.soundcloudUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Sets auf SoundCloud <span aria-hidden="true">→</span>
                    </a>
                  </Button>
                ) : (
                  <p className="mt-4 inline-flex min-h-[44px] items-center border border-line px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fog">
                    Sets auf SoundCloud folgen
                  </p>
                )}
              </div>

              <dl className="m-0 grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-2.5 font-mono text-xs uppercase tracking-[0.06em] text-fog">
                {artist.facts.map((fact) => (
                  <div key={fact.label} className="contents">
                    <dt>{fact.label}</dt>
                    <dd className="m-0 text-bone">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ArtistsSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="artists"
      aria-label="Artists"
      className="scroll-mt-20 px-gutter pb-section pt-section-tight md:scroll-mt-24"
    >
      <SectionHeader
        eyebrow={ARTISTS_HEADER.eyebrow}
        titleLines={ARTISTS_HEADER.titleLines}
        aside={
          <p className="m-0 max-w-[40ch] text-fog">{ARTISTS_HEADER.intro}</p>
        }
      />

      <div className="border-t border-line">
        {ARTISTS.map((artist) => (
          <ArtistRow
            key={artist.id}
            artist={artist}
            isOpen={openId === artist.id}
            onToggle={() =>
              setOpenId((prev) => (prev === artist.id ? null : artist.id))
            }
          />
        ))}
      </div>
    </section>
  );
}
