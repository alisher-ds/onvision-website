import type { MetadataRoute } from "next";
import { LOCALES, localePath } from "@/data/content";

export const dynamic = "force-static";

const BASE_URL = "https://www.onvision.uz";

const ROUTES = [
  "/",
  "/about",
  "/solutions",
  "/solutions/manufacture",
  "/solutions/retail",
  "/solutions/horeca",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    for (const locale of LOCALES) {
      const urlPath = localePath(locale, route);
      entries.push({
        url: `${BASE_URL}${urlPath === "/" ? "" : urlPath}`,
        lastModified: new Date("2026-12-21"),
        changeFrequency: route === "/" ? "weekly" : "monthly",
        priority: route === "/" ? 1 : route === "/solutions" ? 0.9 : 0.8,
        alternates: {
          languages: {
            uz: `${BASE_URL}${localePath("uz", route)}`,
            en: `${BASE_URL}${localePath("en", route)}`,
            ru: `${BASE_URL}${localePath("ru", route)}`,
          },
        },
      });
    }
  }

  return entries;
}
