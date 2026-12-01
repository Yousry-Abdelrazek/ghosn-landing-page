import type { Metadata, Viewport } from "next";

import { content, type Lang } from "@/content";
import { withBase } from "@/base";

export const viewport: Viewport = { themeColor: "#f6f6f3", width: "device-width", initialScale: 1 };

export function metaFor(lang: Lang): Metadata {
  const m = content[lang].meta;
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    // Set NEXT_PUBLIC_SITE_URL (e.g. https://ghosn.example) so shared links show the preview image.
    metadataBase: site ? new URL(site) : undefined,
    title: m.title,
    description: m.description,
    // metadataBase resolves og/alternate URLs; the icon stays relative, so it
    // needs the base path explicitly.
    icons: { icon: withBase("/icon.png") },
    alternates: { languages: { ar: "/", en: "/en/" } },
    openGraph: { title: m.title, description: m.description, images: [`/screens/dashboard-${lang}.webp`], locale: lang === "ar" ? "ar_SA" : "en_US", type: "website" },
  };
}
