import Link from "next/link";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";

export function NotFound() {
  return (
    <main className="min-h-[60vh] bg-[#eaf4f9]">
      <PublicPageHeader title="We can’t find that page" description="It may have moved, or the address may be mistyped. Try the home page, or search for what you need.">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="cpsar-btn cpsar-btn-primary">Go to the home page</Link>
          <Link href="/search" className="cpsar-btn cpsar-btn-outline">Search CPSAR</Link>
        </div>
      </PublicPageHeader>
    </main>
  );
}
