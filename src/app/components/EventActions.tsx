import { CalendarPlus, ChevronDown } from "lucide-react";
import { eventOverAt, eventWhen } from "@/lib/event-schedule";
import { googleCalendarUrl, type CalendarEvent } from "@/lib/event-calendar";
import { WhatsAppIcon } from "./BrandIcons";

function currentTimestamp() {
  return Date.now();
}

const menuLink = "flex min-h-11 items-center rounded-lg px-3 font-semibold hover:bg-[#eaf4f9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]";

/** Plain links, so they work without JavaScript and send nothing until someone presses them. */
export function EventActions({ event }: { event: CalendarEvent }) {
  const overAt = eventOverAt({ starts_at: event.startsAt, ends_at: event.endsAt });
  const google = overAt !== null && overAt > currentTimestamp() ? googleCalendarUrl(event) : null;
  const message = [event.title, [eventWhen(event.startsAt, event.endsAt), event.location].filter(Boolean).join(", "), event.url].join("\n");

  return (
    <div className="mt-6 flex flex-wrap items-start gap-3">
      {google && <details className="group relative">
        <summary className="cpsar-btn cpsar-btn-primary cursor-pointer list-none !px-5 [&::-webkit-details-marker]:hidden"><CalendarPlus aria-hidden="true" className="size-5" />Add to calendar<ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" /></summary>
        <ul className="absolute left-0 top-full z-20 mt-2 w-64 rounded-2xl border border-[#c7dce9] bg-white p-2 text-[#14365F] shadow-[0_16px_40px_rgba(15,45,74,0.2)]">
          <li><a href={google} target="_blank" rel="noopener noreferrer" className={menuLink}>Google Calendar</a></li>
          <li><a href={`${new URL(event.url).pathname}/calendar.ics`} download className={menuLink}>Apple, Outlook or other</a></li>
        </ul>
      </details>}
      <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="cpsar-btn cpsar-btn-outline !px-5"><WhatsAppIcon className="size-5" />Share on WhatsApp</a>
    </div>
  );
}
