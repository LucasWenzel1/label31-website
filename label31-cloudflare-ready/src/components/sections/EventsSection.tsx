import { imgProps } from "@/lib/img";
import { useMemo, useState } from "react";
import { m as motion, useMotionValue, useSpring } from "framer-motion";
import { MagneticWrapper } from "@/components/common/MagneticLink";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import {
  EVENTS,
  FORMAT_ACCENT_MAP,
  getUpcomingEvents,
  type EventRecord,
} from "@/data/events";
import { EVENTS_HEADER } from "@/data/site";
import { useFinePointer } from "@/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { formatEventDate, getDaysUntilEvent } from "@/lib/utils";

export function EventsSection() {
  const upcomingEvents = useMemo(() => getUpcomingEvents(EVENTS), []);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const [hoveredEvent, setHoveredEvent] = useState<EventRecord | null>(null);
  const pointerX = useMotionValue(-999);
  const pointerY = useMotionValue(-999);
  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 24 });

  const enableFloatingPreview = finePointer && !reducedMotion;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enableFloatingPreview) return;
    pointerX.set(event.clientX);
    pointerY.set(event.clientY);
  };

  return (
    <section
      id="dates"
      aria-label="Nächste Dates"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredEvent(null)}
      className="relative scroll-mt-20 px-gutter pb-section pt-0 md:scroll-mt-24"
    >
      <SectionHeader
        eyebrow={EVENTS_HEADER.eyebrow}
        titleLines={EVENTS_HEADER.titleLines}
        aside={
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.08em] text-fog">
            {EVENTS_HEADER.note}
          </p>
        }
      />

      <div className="border-t border-line">
        {upcomingEvents.length === 0 ? (
          <div className="border-b border-line py-10">
            <p className="m-0 max-w-[48ch] text-fog">
              {EVENTS_HEADER.emptyMessage}
            </p>
          </div>
        ) : (
          <ul className="m-0 list-none p-0">
            {upcomingEvents.map((ev, index) => {
              const isNext = index === 0;
              const accent = FORMAT_ACCENT_MAP[ev.format];
              const daysLeft = isNext ? getDaysUntilEvent(ev.event_date) : null;

              return (
                <li
                  key={ev.id}
                  onMouseEnter={() => enableFloatingPreview && setHoveredEvent(ev)}
                  onMouseLeave={() => enableFloatingPreview && setHoveredEvent(null)}
                  className={
                    isNext
                      ? "my-3 border border-line bg-ink-elevated md:my-0 md:border-0 md:border-b md:border-line md:bg-transparent"
                      : "border-b border-line"
                  }
                >
                  <motion.article
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="group grid grid-cols-1 items-center gap-4 pb-6 md:grid-cols-[170px_1fr_auto] md:gap-8 md:py-8"
                  >
                    {/* Mobile featured image */}
                    {isNext && (
                      <div className="aspect-[16/10] w-full overflow-hidden md:hidden">
                        <img
                          {...imgProps(ev.image_url, "100vw")}
                          alt={ev.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    {/* Date, location, format */}
                    <div
                      className={
                        isNext
                          ? "px-5 font-mono text-[13px] tracking-[0.06em] text-stamp tabular-nums md:px-0"
                          : "pt-6 font-mono text-[13px] tracking-[0.06em] text-stamp tabular-nums md:pt-0"
                      }
                    >
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: accent.dot }}
                        />
                        <span>{formatEventDate(ev.event_date)}</span>
                      </div>
                      <div className="mt-1.5 text-[11px] text-fog">
                        {ev.venue}
                        {ev.doors_time ? ` · ${ev.doors_time}` : ""}
                      </div>
                      <div
                        className="mt-0.5 text-[11px] uppercase"
                        style={{ color: accent.text }}
                      >
                        {ev.format}
                      </div>
                    </div>

                    {/* Title, meta, countdown */}
                    <div className={isNext ? "min-w-0 px-5 md:px-0" : "min-w-0"}>
                      <h3
                        className="m-0 font-display text-[clamp(34px,7vw,100px)] font-black uppercase leading-[0.88] text-bone transition-transform duration-500 ease-expo md:group-hover:translate-x-4"
                        style={
                          hoveredEvent?.id === ev.id
                            ? { color: accent.text }
                            : undefined
                        }
                      >
                        {ev.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] font-medium text-fog">
                        {ev.subtitle}
                      </p>

                      {daysLeft !== null && (
                        <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-fog">
                          <b className="mr-2.5 font-display text-[30px] font-extrabold leading-none tracking-normal text-bone">
                            {daysLeft}
                          </b>
                          {daysLeft === 1 ? "Tag" : "Tage"} bis zur Nacht
                        </div>
                      )}
                    </div>

                    {/* Ticket / Info CTA */}
                    <div className={isNext ? "px-5 md:px-0" : "pb-6 md:pb-0"}>
                      <MagneticWrapper>
                        <Button
                          asChild
                          variant="outline"
                          disabled={ev.is_sold_out}
                        >
                          <a
                            href={ev.ticket_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-disabled={ev.is_sold_out || undefined}
                          >
                            <span>
                              {ev.is_sold_out ? "Ausverkauft" : ev.cta_label}
                            </span>
                            <span aria-hidden="true">→</span>
                          </a>
                        </Button>
                      </MagneticWrapper>
                    </div>
                  </motion.article>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Desktop floating image preview */}
      {enableFloatingPreview && hoveredEvent && (
        <motion.div
          aria-hidden="true"
          style={{
            left: smoothX,
            top: smoothY,
          }}
          initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed z-30 aspect-square w-[min(26vw,320px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-line bg-ink-elevated shadow-2xl"
        >
          <img
            {...imgProps(hoveredEvent.image_url, "320px")}
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>
      )}
    </section>
  );
}
