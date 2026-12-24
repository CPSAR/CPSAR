import type { Metadata } from "next";
import { Contact } from "../pages/Contact";

export const metadata: Metadata = { title: "Contact" };

const subjectByLink: Record<string, string> = {
  membership: "Membership",
  programmes: "Programmes & Events",
  partnership: "Partnerships & Sponsorship",
};

/** Links such as /contact?subject=membership open the form with that subject selected. */
export default async function Page({ searchParams }: { searchParams: Promise<{ subject?: string | string[] }> }) {
  const { subject } = await searchParams;
  const initialSubject = typeof subject === "string" ? subjectByLink[subject] : undefined;
  return <Contact key={initialSubject} initialSubject={initialSubject} />;
}
