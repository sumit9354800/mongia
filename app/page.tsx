import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Courses } from "@/components/sections/Courses";
import { WhyUs } from "@/components/sections/WhyUs";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/ui/CtaBand";

/** Home: a short overview. Each block links to its own full page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Courses limit={6} />
      <AboutSplit />
      <WhyUs showAbout={false} />
      <Process />
      <GalleryPreview />
      <Reviews />
      <Faq limit={4} />
      <CtaBand />
    </>
  );
}
