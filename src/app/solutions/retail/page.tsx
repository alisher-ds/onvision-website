import { SiteShell } from "@/components/SiteShell";
import { RetailPageView } from "@/views/RetailPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "retail");

export default function RetailPage() {
  return (
    <SiteShell locale="uz">
      <RetailPageView locale="uz" />
    </SiteShell>
  );
}
