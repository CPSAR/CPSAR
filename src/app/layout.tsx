import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site";
import { Layout } from "./components/Layout";
import "../styles/index.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
});

/** Rebuild cached pages at most once a minute, so events and scheduled news change on time. */
export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CPSAR | Clinical Psychology Students Association of Rwanda",
    template: "%s | CPSAR",
  },
  description:
    "The Clinical Psychology Students Association of Rwanda supports students through professional development, community, research, and mental health advocacy.",
  openGraph: {
    type: "website",
    locale: "en_RW",
    siteName: "CPSAR",
    title: "CPSAR | Clinical Psychology Students Association of Rwanda",
    description:
      "Building Rwanda’s next generation of mental health professionals through community, research, and advocacy.",
  },
  twitter: { card: "summary_large_image", site: "@cpsarwanda" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#24578E",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
