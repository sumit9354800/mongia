import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Fees } from "@/components/sections/Fees";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "Fees aur Batches",
  description: `Sabhi computer courses ki fees, duration aur batch timings — installment option available. ${SITE_CONFIG.name}, ${SITE_CONFIG.seoCity}.`,
  path: "/fees",
});

export default function FeesPage() {
  return (
    <>
      <PageHero
        title="Fees aur Batches"
        subtitle="Transparent fees, koi hidden charge nahi. Morning, Evening aur Weekend batches."
        crumbs={[{ name: "Fees", path: "/fees" }]}
      />
      <Fees />
      <CtaBand />
    </>
  );
}
