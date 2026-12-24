import type { Metadata } from "next";
import { HomePage } from "./pages/HomePage";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <HomePage />;
}
