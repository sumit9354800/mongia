import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Stats } from "@/components/sections/Stats";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Mentors } from "@/components/sections/Mentors";
import { FounderMessage } from "@/components/sections/FounderMessage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "About Us",
  description: `${SITE_CONFIG.name} — experienced trainers, one computer per student, practical training and flexible batches, ${SITE_CONFIG.seoCity}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle={`Practical computer training in ${SITE_CONFIG.address.locality}, ${SITE_CONFIG.address.city} — for students, homemakers and working professionals.`}
        crumbs={[{ name: "About", path: "/about" }]}
      />
      <AboutSplit link={false} />
      <Stats />
      <WhyUs showAbout={false} />
      <Mentors />
      <FounderMessage />
      <Process />
      <Reviews />
      <CtaBand />
    </>
  );
}
