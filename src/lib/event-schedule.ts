import type { PublicContentRecord } from "@/lib/public-content";

const timeZone = "Africa/Kigali";
const kigaliOffset = 2 * 60 * 60 * 1000;
const oneDay = 24 * 60 * 60 * 1000;
/** Events without a date stay "new" for two weeks after they were last edited. */
const undatedDays = 14;

function time(value: unknown) {
  return typeof value === "string" && value ? Date.parse(value) : Number.NaN;
}

function dayNumber(timestamp: number) {
  return Math.floor((timestamp + kigaliOffset) / oneDay);
}

/** Midnight in Kigali at the start of the given day. */
export function startOfKigaliDay(timestamp: number) {
  return dayNumber(timestamp) * oneDay - kigaliOffset;
}

/**
 * The moment an event is over: its end time or, when staff left that empty, the end of the day it starts.
 * Null means the event has no date yet.
 */
export function eventOverAt(event: Record<string, unknown>): number | null {
  const start = time(event.starts_at);
  const end = time(event.ends_at);
  if (Number.isNaN(start)) return null;
  return end > start ? end : startOfKigaliDay(start) + oneDay;
}

/** When the home page should stop advertising an event. */
export function eventAdvertUntil(event: PublicContentRecord): number {
  const updated = time(event.updated_at) || time(event.created_at) || 0;
  return eventOverAt(event) ?? updated + undatedDays * oneDay;
}

/** "Today", "In 3 days" and so on, counted in Kigali days. */
export function eventCountdown(startsAt: string, now: number) {
  const start = time(startsAt);
  if (Number.isNaN(start)) return "New event";
  if (start <= now) return "Happening now";
  const days = dayNumber(start) - dayNumber(now);
  return days === 0 ? "Today" : days === 1 ? "Tomorrow" : days <= 30 ? `In ${days} days` : "Upcoming event";
}

/** Date and time in Kigali. Midnight means staff gave only a date. */
export function eventWhen(startsAt: string, endsAt = "") {
  const start = time(startsAt);
  if (Number.isNaN(start)) return "Date to be announced";
  const end = time(endsAt);
  const day = (value: number) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone }).format(value);
  const clock = (value: number) => value === startOfKigaliDay(value) ? "" : new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(value);
  const withClock = (value: number) => [day(value), clock(value)].filter(Boolean).join(", ");
  if (!(end > start)) return withClock(start);
  if (dayNumber(start) !== dayNumber(end)) return `${withClock(start)} – ${withClock(end)}`;
  return clock(start) ? `${withClock(start)}–${clock(end)}` : day(start);
}

/** A single short line for small spaces, such as "Sun 27 Dec, 14:00" or "27 Dec – 28 Dec". */
export function eventWhenShort(startsAt: string, endsAt = "") {
  const start = time(startsAt);
  if (Number.isNaN(start)) return "Date to be announced";
  const end = time(endsAt);
  const day = (value: number) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone }).format(value);
  if (end > start && dayNumber(end) !== dayNumber(start)) return `${day(start)} – ${day(end)}`;
  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone }).format(start);
  const clock = start === startOfKigaliDay(start) ? "" : `, ${new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(start)}`;
  return `${weekday} ${day(start)}${clock}`;
}
