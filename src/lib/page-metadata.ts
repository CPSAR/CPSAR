import type { Metadata } from "next";

type PageDetails = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Set when the page has its own opengraph-image file, which then supplies the picture. */
  ownPreview?: boolean;
};

/** Google cuts descriptions at about 160 characters, so stop at the end of a word before that. */
export function shortDescription(text: string, fallback: string) {
  const clean = text.replace(/\s+/g, " ").trim() || fallback;
  if (clean.length <= 158) return clean;
  return `${clean.slice(0, 157).replace(/\s+\S*$/, "").replace(/[,;:.–-]+$/, "")}…`;
}

/** Title, description and sharing details for one public page. The layout adds "| CPSAR" to the title. */
export function pageMetadata({ title, description, path, type = "website", ownPreview = false }: PageDetails): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: `${title} | CPSAR`,
      description,
      siteName: "CPSAR",
      locale: "en_RW",
      ...(ownPreview ? {} : { images: [{ url: "/opengraph-image.jpg", alt: "CPSAR" }] }),
    },
  };
}
