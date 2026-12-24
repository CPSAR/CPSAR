"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { cmsCollections } from "@/lib/admin-cms";

const links = [
  ["/admin/overview", "Overview"],
  ...Object.entries(cmsCollections).map(([key, value]) => [`/admin/${key}`, value.label] as [string, string]),
  ["/admin/messages", "Contact messages"],
  ["/admin/subscribers", "Newsletter subscribers"],
];

export function AdminShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch("/api/admin/session").then(async (response) => {
      if (!response.ok) { router.replace("/admin/login"); return; }
      const data = await response.json();
      setEmail(data.user?.email ?? "Staff");
      setReady(true);
    }).catch(() => router.replace("/admin/login"));
  }, [router]);

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
  }

  function navigationLinks() {
    return links.map(([href, label]) => (
      <Link
        key={href}
        href={href}
        aria-current={path === href ? "page" : undefined}
        onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm ${path === href ? "bg-white font-semibold text-[#173a60]" : "text-blue-100 hover:bg-white/10"}`}
      >
        {label}
      </Link>
    ));
  }

  return (
    <div className="cpsar-admin min-h-screen bg-slate-100 text-slate-900 lg:flex">
      <aside className="bg-[#173a60] p-4 text-white sm:p-6 lg:min-h-screen lg:w-64 lg:shrink-0">
        <Link href="/admin/overview" className="text-lg font-bold">CPSAR Admin</Link>
        <details className="mt-3 lg:hidden">
          <summary className="flex min-h-11 cursor-pointer items-center rounded-lg border border-white/25 px-3 text-sm font-semibold">
            Browse admin pages
          </summary>
          <nav aria-label="Admin navigation" className="mt-2 grid grid-cols-1 gap-1 min-[420px]:grid-cols-2 sm:grid-cols-3">
            {navigationLinks()}
          </nav>
        </details>
        <nav aria-label="Admin navigation" className="mt-5 hidden flex-col gap-1 lg:flex">
          {navigationLinks()}
        </nav>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-3 lg:mt-6 lg:block lg:pt-4">
          <span className="min-w-0 break-all text-xs text-blue-100">{email || "Checking session…"}</span>
          <button onClick={signOut} className="min-h-11 text-sm underline underline-offset-4">Sign out</button>
        </div>
        <Link href="/" className="mt-4 inline-block text-xs text-blue-100 underline">View public website</Link>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{ready ? children : <p role="status" className="p-4 text-slate-600">Checking staff access…</p>}</main>
    </div>
  );
}
