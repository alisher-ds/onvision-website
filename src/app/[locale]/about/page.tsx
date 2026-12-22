import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { AboutPageView } from "@/views/AboutPageView";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale } from "@/data/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ru" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "uz") return {};
  return buildPageMetadata(locale, "about");
}

export default async function LocalizedAboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "uz") notFound();
  return (
    <SiteShell locale={locale}>
      <AboutPageView locale={locale} />
    </SiteShell>
  );
}
