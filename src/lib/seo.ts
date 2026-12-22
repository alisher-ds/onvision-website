import type { Metadata } from "next";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";

type PageKey = keyof (typeof SITE_CONTENT)["uz"]["meta"];

const BASE_URL = "https://www.onvision.uz";

const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  about: "/about",
  solutions: "/solutions",
  manufacture: "/solutions/manufacture",
  retail: "/solutions/retail",
  horeca: "/solutions/horeca",
  contact: "/contact",
};

export function buildPageMetadata(locale: Locale, page: PageKey): Metadata {
  const path = PAGE_PATHS[page];
  const meta = SITE_CONTENT[locale].meta[page];
  const canonicalPath = localePath(locale, path);

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `${BASE_URL}${canonicalPath === "/" ? "" : canonicalPath}`,
      languages: {
        "x-default": `${BASE_URL}${path}`,
        uz: `${BASE_URL}${localePath("uz", path)}`,
        en: `${BASE_URL}${localePath("en", path)}`,
        ru: `${BASE_URL}${localePath("ru", path)}`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${BASE_URL}${canonicalPath}`,
      siteName: "Onvision",
      type: "website",
      images: [{ url: "/logo-social.png", width: 1200, height: 630, alt: "Onvision" }],
    },
  };
}
