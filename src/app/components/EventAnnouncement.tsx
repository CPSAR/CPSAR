"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { EventAnnouncement as Announcement } from "@/lib/event-announcement";

const dismissalPrefix = "cpsar:event-announcement:dismissed:";
const refreshInterval = 120_000;

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Africa/Kigali",
  }).format(date);
}

export function EventAnnouncement() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [event, setEvent] = useState<Announcement | null>(null);
  const dismissed = useRef(new Set<string>());
  const lastLoaded = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    let loading = false;

    async function refresh(force = false) {
      if (loading || (!force && Date.now() - lastLoaded.current < 30_000)) return;
      loading = true;
      try {
        const response = await fetch("/api/event-announcement", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data: { event: Announcement | null } = await response.json();
        if (controller.signal.aborted) return;
        lastLoaded.current = Date.now();
        const next = data.event;
        if (next) {
          try {
            if (window.localStorage.getItem(dismissalPrefix + next.id)) dismissed.current.add(next.id);
          } catch {
            // The in-memory dismissal still works when storage is unavailable.
          }
        }
        setEvent(next && !dismissed.current.has(next.id) ? next : null);
      } catch {
        // The announcement is optional and should never interrupt page browsing.
      } finally {
        loading = false;
      }
    }

    function onVisibilityChange() {
      if (document.visibilityState === "visible") void refresh();
    }

    function onStorage(event: StorageEvent) {
      if (event.key?.startsWith(dismissalPrefix) && event.newValue) {
        const id = event.key.slice(dismissalPrefix.length);
        dismissed.current.add(id);
        setEvent((current) => current?.id === id ? null : current);
      }
    }

    void refresh();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh(true);
    }, refreshInterval);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("storage", onStorage);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [pathname]);

  function dismiss(id: string) {
    dismissed.current.add(id);
    try {
      window.localStorage.setItem(dismissalPrefix + id, "1");
    } catch {
      // Keep the dismissal for this visit if storage is unavailable.
    }
    setEvent(null);
  }

  if (!event) return null;
  const href = `/events/${encodeURIComponent(event.slug)}`;
  // The home page has its own event advert, and on an event page this would cover the calendar menu.
  if (pathname === "/" || pathname.startsWith("/events/")) return null;
  const date = event.startsAt ? formatDate(event.startsAt) : "";

  return (
    <motion.aside
      aria-label="Event announcement"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.22 }}
      className="fixed bottom-[max(5rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-[#b8d6e7] bg-white text-[#14365F] shadow-[0_14px_45px_rgba(15,45,74,0.22)] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:left-6"
    >
      <span role="status" className="sr-only">
        Event announcement. {event.title}{date ? `, ${date}` : ", date to be announced"}.
      </span>
      <div className="flex items-start justify-between gap-2 px-4 pt-3">
        <p className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[#24578E]">
          <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#e5f4fa] text-[#24578E]">
            <CalendarDays className="size-4" />
          </span>
          {date ? "Upcoming event" : "Event announcement"}
        </p>
        <button
          type="button"
          onClick={() => dismiss(event.id)}
          aria-label="Dismiss event announcement"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[#54728b] transition-colors hover:bg-[#eaf4f9] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="px-4 pb-4">
        <h2 className="cpsar-type-card line-clamp-2 font-bold [overflow-wrap:anywhere]">{event.title}</h2>
        {date && event.startsAt
          ? <p className="mt-2 text-sm font-medium text-[#355a7e]"><time dateTime={event.startsAt}>{date}</time></p>
          : <p className="mt-2 text-sm font-medium text-[#355a7e]">Date to be announced</p>}
        {event.location && (
          <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span className="line-clamp-1 [overflow-wrap:anywhere]">{event.location}</span>
          </p>
        )}
        <Link
          href={href}
          onClick={() => dismiss(event.id)}
          className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"
        >
          View event <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </motion.aside>
  );
}
