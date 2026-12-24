"use client";

import { useSyncExternalStore } from "react";

/** "all" also allows content from other companies, such as Google Maps. */
export type CookieChoice = "all" | "essential";
type ConsentState = CookieChoice | "undecided" | "reviewing" | "unknown";

const cookieName = "cpsar-cookie-choice";
const sixMonths = 60 * 60 * 24 * 180;
const listeners = new Set<() => void>();
/** Used when the browser refuses cookies, so the banner still closes for this visit. */
let choiceThisVisit: CookieChoice | null = null;
let reviewing = false;

function savedChoice(): CookieChoice | null {
  const value = document.cookie.match(new RegExp(`(?:^|; )${cookieName}=(all|essential)(?:;|$)`))?.[1];
  return (value as CookieChoice | undefined) ?? choiceThisVisit;
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function saveCookieChoice(choice: CookieChoice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${cookieName}=${choice}; Path=/; Max-Age=${sixMonths}; SameSite=Lax${secure}`;
  choiceThisVisit = choice;
  reviewing = false;
  notify();
}

export function reviewCookieChoice() {
  reviewing = true;
  notify();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** "unknown" while the server renders, so cached pages never contain one visitor's choice. */
export function useCookieConsent(): ConsentState {
  return useSyncExternalStore<ConsentState>(subscribe, () => reviewing ? "reviewing" : savedChoice() ?? "undecided", () => "unknown");
}
