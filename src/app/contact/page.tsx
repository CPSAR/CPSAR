import { pageMetadata } from "@/lib/page-metadata";
import { Contact } from "../pages/Contact";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact CPSAR about membership, programmes, research or partnership. Send a message, call us or find our office in Huye.",
  path: "/contact",
});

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
