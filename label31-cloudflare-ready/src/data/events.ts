export type EventFormat =
  | "HomeSession"
  | "Face 2 Face"
  | "Takeover"
  | "Lulu"
  | "Daydrinking"
  | "WM26"
  | "Geheim";

/**
 * Datenstruktur 1:1 vorbereitet für eine spätere Datenbanktabelle (z. B. `events` in Supabase).
 * Spaltennamen in snake_case entsprechen direkt dem künftigen DB-Schema.
 */
export interface EventRecord {
  id: string;
  title: string;
  slug: string;
  /** ISO-Datum im Format YYYY-MM-DD */
  event_date: string;
  /** Optionale Einlass-Uhrzeit, z. B. "ab 20:00 Uhr" */
  doors_time: string | null;
  venue: string;
  city: string;
  format: EventFormat;
  subtitle: string;
  image_url: string;
  /** Ticket- oder Info-Link (z. B. Ticket Tailor oder Instagram) */
  ticket_url: string;
  cta_label: string;
  is_sold_out: boolean;
  created_at: string;
}

export const FORMAT_ACCENT_MAP: Record<EventFormat, { dot: string; text: string }> = {
  HomeSession: {
    dot: "var(--accent-homesession)",
    text: "var(--accent-homesession-text)",
  },
  "Face 2 Face": {
    dot: "var(--accent-face2face)",
    text: "var(--accent-face2face)",
  },
  Takeover: {
    dot: "var(--accent-takeover)",
    text: "var(--accent-takeover)",
  },
  Lulu: {
    dot: "var(--accent-lulu)",
    text: "var(--accent-lulu)",
  },
  Daydrinking: {
    dot: "var(--accent-daydrinking-soft)",
    text: "var(--accent-daydrinking-soft)",
  },
  WM26: {
    dot: "var(--accent-wm26)",
    text: "var(--accent-wm26)",
  },
  Geheim: {
    dot: "var(--accent-secret)",
    text: "var(--accent-secret)",
  },
};

export const EVENTS: EventRecord[] = [
  {
    id: "evt-360-central-station-2026-12-05",
    title: "360° Central Station",
    slug: "360-central-station",
    event_date: "2026-12-05",
    doors_time: "ab 22:30 Uhr",
    venue: "Centralstation",
    city: "Darmstadt",
    format: "Face 2 Face",
    subtitle: "Darmstadt · Teil 2/2 · 360° Boilerroom-Energy im Face2Face Format",
    image_url: "/images/events/event-360-central-station.jpg",
    ticket_url: "https://www.ztix.de/centralstation/events/360-by-label31-f3jcrd/tickets",
    cta_label: "Tickets",
    is_sold_out: false,
    created_at: "2026-10-01T12:00:00Z",
  },
  {
    id: "evt-home-session-vol-5-2026-12-31",
    title: "Home Session Vol. 5 (NYE Edition)",
    slug: "home-session-vol-5",
    event_date: "2026-12-31",
    doors_time: "ab 20:00 Uhr",
    venue: "Darmstadt",
    city: "Darmstadt",
    format: "HomeSession",
    subtitle: "3 Floors · 15 DJs · Finale HomeSession gemeinsam mit @pregame.da",
    image_url: "/images/events/event-nye-special.jpg",
    ticket_url: "https://www.tickettailor.com/events/label31/2575956",
    cta_label: "Tickets",
    is_sold_out: false,
    created_at: "2026-12-10T12:00:00Z",
  },
];

/**
 * Filtert vergangene Events automatisch aus (bleiben sichtbar bis 08:00 Uhr am Folgetag)
 * und sortiert chronologisch aufsteigend.
 */
export function getUpcomingEvents(
  events: EventRecord[] = EVENTS,
  now: Date = new Date()
): EventRecord[] {
  return events
    .filter((event) => {
      const [year, month, day] = event.event_date.split("-").map(Number);
      if (!year || !month || !day) return false;
      const cutoff = new Date(year, month - 1, day + 1, 8, 0, 0);
      return cutoff.getTime() >= now.getTime();
    })
    .sort((a, b) => a.event_date.localeCompare(b.event_date));
}
