import { SiteShell } from "@/components/SiteShell";
import { ManufacturePageView } from "@/views/ManufacturePageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "manufacture");

export default function ManufacturePage() {
  return (
    <SiteShell locale="uz">
      <ManufacturePageView locale="uz" />
    </SiteShell>
  );
}
