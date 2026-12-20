import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Contact } from "@/components/sections/Contact";

export const metadata = pageMetadata({
  title: "Contact Us — Book a Free Demo",
  description: `${SITE_CONFIG.name}, ${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.locality}. Call ${SITE_CONFIG.phoneDisplay} or fill in the form to book a free demo class.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Call, WhatsApp or fill in the form — and book your free demo class."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <Contact />
    </>
  );
}
