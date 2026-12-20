import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "FAQ — Aksar Puche Jaane Wale Sawal",
  description: `Fees, batches, certificate, demo class aur placement se jude sawalon ke jawab — ${SITE_CONFIG.name}.`,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Aksar Puche Jaane Wale Sawal"
        subtitle="Jawab nahi mila? Call ya WhatsApp kijiye — hum turant batayenge."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />
      <Faq heading={false} />
      <CtaBand />
    </>
  );
}
