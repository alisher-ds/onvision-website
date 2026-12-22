import { SiteShell } from "@/components/SiteShell";
import { ContactPageView } from "@/views/ContactPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("uz", "contact");

export default function ContactPage() {
  return (
    <SiteShell locale="uz">
      <ContactPageView locale="uz" />
    </SiteShell>
  );
}
