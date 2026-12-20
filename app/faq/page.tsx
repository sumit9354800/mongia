import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "FAQ — Frequently Asked Questions",
  description: `Answers to common questions about fees, batches, certificates, demo classes and placement — ${SITE_CONFIG.name}.`,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Didn't find your answer? Call or WhatsApp us — we'll reply quickly."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />
      <Faq heading={false} />
      <CtaBand />
    </>
  );
}
