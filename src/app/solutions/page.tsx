import { SiteShell } from "@/components/SiteShell";
import { SolutionsOverviewView } from "@/views/SolutionsOverviewView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "solutions");

export default function SolutionsPage() {
  return (
    <SiteShell locale="uz">
      <SolutionsOverviewView locale="uz" />
    </SiteShell>
  );
}
