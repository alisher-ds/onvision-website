import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { HomePageView } from "@/views/HomePageView";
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
  return buildPageMetadata(locale, "home");
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "uz") notFound();
  return (
    <SiteShell locale={locale}>
      <HomePageView locale={locale} />
    </SiteShell>
  );
}
