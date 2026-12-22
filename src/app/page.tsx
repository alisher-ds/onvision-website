import { SiteShell } from "@/components/SiteShell";
import { HomePageView } from "@/views/HomePageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "home");

export default function HomePage() {
  return (
    <SiteShell locale="uz">
      <HomePageView locale="uz" />
    </SiteShell>
  );
}
