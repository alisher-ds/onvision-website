import { SiteShell } from "@/components/SiteShell";
import { AboutPageView } from "@/views/AboutPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "about");

export default function AboutPage() {
  return (
    <SiteShell locale="uz">
      <AboutPageView locale="uz" />
    </SiteShell>
  );
}
