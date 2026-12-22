import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { RetailPageView } from "@/views/RetailPageView";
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
  return buildPageMetadata(locale, "retail");
}

export default async function LocalizedRetailPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "uz") notFound();
  return (
    <SiteShell locale={locale}>
      <RetailPageView locale={locale} />
    </SiteShell>
  );
}
