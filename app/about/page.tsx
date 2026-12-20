import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Stats } from "@/components/sections/Stats";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "About Us",
  description: `${SITE_CONFIG.name} ke baare mein — experienced trainers, 1 student 1 computer, practical training aur flexible batches, ${SITE_CONFIG.seoCity}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="Hamare Baare Mein" subtitle={SITE_CONFIG.about} crumbs={[{ name: "About", path: "/about" }]} />
      <Stats />
      <WhyUs showAbout={false} />
      <Process />
      <Reviews />
      <CtaBand />
    </>
  );
}
