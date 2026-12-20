import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Fees } from "@/components/sections/Fees";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "Fees & Batches",
  description: `Fees, duration and batch timings for all computer courses — installment option available. ${SITE_CONFIG.name}, ${SITE_CONFIG.seoCity}.`,
  path: "/fees",
});

export default function FeesPage() {
  return (
    <>
      <PageHero
        title="Fees & Batches"
        subtitle="Transparent fees with no hidden charges. Morning, Evening and Weekend batches."
        crumbs={[{ name: "Fees", path: "/fees" }]}
      />
      <Fees />
      <CtaBand />
    </>
  );
}
