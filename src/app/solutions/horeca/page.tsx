import { SiteShell } from "@/components/SiteShell";
import { HoReCaPageView } from "@/views/HoReCaPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "horeca");

export default function HoReCaPage() {
  return (
    <SiteShell locale="uz">
      <HoReCaPageView locale="uz" />
    </SiteShell>
  );
}
