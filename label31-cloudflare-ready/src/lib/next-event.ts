import { getUpcomingEvents, type EventRecord } from "@/data/events";

/** Nächstes anstehendes Event (oder undefined, wenn keins feststeht). */
export function getNextEvent(): EventRecord | undefined {
  return getUpcomingEvents()[0];
}

/** "2026-12-31" -> "31.12." */
export function formatEventDate(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${day}.${month}.`;
}

/** Ticket-Ziel: externer Link, solange ein Event mit Tickets ansteht, sonst Termine-Abschnitt. */
export function getTicketTarget(event: EventRecord | undefined) {
  if (event && !event.is_sold_out && event.ticket_url) {
    return {
      href: event.ticket_url,
      external: true as const,
    };
  }
  return { href: "#dates", external: false as const };
}
