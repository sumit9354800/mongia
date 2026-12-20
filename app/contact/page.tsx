import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Contact } from "@/components/sections/Contact";

export const metadata = pageMetadata({
  title: "Contact Us — Free Demo Book Karein",
  description: `${SITE_CONFIG.name}, ${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.locality}. Call ${SITE_CONFIG.phoneDisplay} ya form bhar kar free demo class book karein.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Humse Sampark Karein"
        subtitle="Call kijiye, WhatsApp kijiye ya form bhariye — free demo class ke saath."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <Contact />
    </>
  );
}
