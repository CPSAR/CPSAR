import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Layout } from "./components/Layout";
import "../styles/index.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cpsarwanda.org"),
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
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2F6F9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable} bg-background`}>
      <body className="font-sans">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
