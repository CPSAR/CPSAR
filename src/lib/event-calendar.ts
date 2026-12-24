import { startOfKigaliDay } from "@/lib/event-schedule";

export type CalendarEvent = { id: string; title: string; location: string; summary: string; startsAt: string; endsAt: string; url: string; updatedAt: string };

const oneDay = 24 * 60 * 60 * 1000;
const kigaliOffset = 2 * 60 * 60 * 1000;

function utcStamp(timestamp: number) {
  return new Date(timestamp).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function kigaliDate(timestamp: number) {
  return new Date(timestamp + kigaliOffset).toISOString().slice(0, 10).replace(/-/g, "");
}

/** Start and end in calendar format. Midnight with no end time means staff gave only a date, so it is an all-day event. */
function calendarTimes(event: CalendarEvent) {
  const start = Date.parse(event.startsAt);
  if (Number.isNaN(start)) return null;
  const end = Date.parse(event.endsAt);
  if (!(end > start) && start === startOfKigaliDay(start)) return { allDay: true, start: kigaliDate(start), end: kigaliDate(start + oneDay) };
  return { allDay: false, start: utcStamp(start), end: utcStamp(end > start ? end : start) };
}

export function googleCalendarUrl(event: CalendarEvent) {
  const times = calendarTimes(event);
  if (!times) return null;
  const url = new URL("https://calendar.google.com/calendar/render");
  url.search = new URLSearchParams({ action: "TEMPLATE", text: event.title, dates: `${times.start}/${times.end}`, details: `${event.summary.slice(0, 500)}\n\n${event.url}`.trim(), location: event.location, ctz: "Africa/Kigali" }).toString();
  return url.toString();
}

function escapeText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r\n|\r|\n/g, "\\n");
}

/** Calendar files allow 75 bytes per line. Longer lines continue on the next one after a space. */
function fold(line: string) {
  const lines: string[] = [];
  let current = "";
  for (const character of line) {
    if (Buffer.byteLength(current + character) > 74) { lines.push(current); current = ` ${character}`; }
    else current += character;
  }
  return [...lines, current].join("\r\n");
}

/** A file for Apple Calendar, Outlook and other calendar apps. */
export function calendarFile(event: CalendarEvent) {
  const times = calendarTimes(event);
  if (!times) return null;
  const kind = times.allDay ? ";VALUE=DATE:" : ":";
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CPSAR//Website//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@cpsar`,
    `DTSTAMP:${utcStamp(Date.parse(event.updatedAt) || Date.parse(event.startsAt))}`,
    `DTSTART${kind}${times.start}`,
    `DTEND${kind}${times.end}`,
    `SUMMARY:${escapeText(event.title)}`,
    ...(event.location ? [`LOCATION:${escapeText(event.location)}`] : []),
    `DESCRIPTION:${escapeText(`${event.summary}\n\n${event.url}`.trim())}`,
    `URL:${event.url}`,
    "END:VEVENT", "END:VCALENDAR", "",
  ].map(fold).join("\r\n");
}
