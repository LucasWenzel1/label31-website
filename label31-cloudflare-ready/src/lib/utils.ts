import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const WEEKDAYS_DE = ["SO", "MO", "DI", "MI", "DO", "FR", "SA"] as const;

/**
 * Formats an ISO date string (YYYY-MM-DD) like "DO 31.12.2026".
 */
export function formatEventDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS_DE[date.getDay()];
  const dd = String(day).padStart(2, "0");
  const mm = String(month).padStart(2, "0");
  return `${weekday} ${dd}.${mm}.${year}`;
}

/**
 * Calculates whole days remaining until the event date.
 * Returns null if the event is already in the past.
 */
export function getDaysUntilEvent(isoDate: string, now: Date = new Date()): number | null {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return null;
  const eventDay = new Date(year, month - 1, day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((eventDay.getTime() - today.getTime()) / 86_400_000);
  return diffDays >= 0 ? diffDays : null;
}
