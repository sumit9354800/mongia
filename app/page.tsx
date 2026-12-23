import { Hero } from "@/components/sections/Hero";
import { FeaturedCourses } from "@/components/sections/FeaturedCourses";
import { CareerDomains } from "@/components/sections/CareerDomains";
import { ImpactBento } from "@/components/sections/ImpactBento";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { WhyUs } from "@/components/sections/WhyUs";
import { Mentors } from "@/components/sections/Mentors";
import { Reviews } from "@/components/sections/Reviews";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { FounderMessage } from "@/components/sections/FounderMessage";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/ui/CtaBand";

/** Home: overview in the style of a modern ed-tech landing page. Each block links to its own page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <CareerDomains />
      <ImpactBento />
      <AboutSplit />
      <WhyUs showAbout={false} />
      <Mentors />
      <Reviews />
      <GalleryPreview />
      <FounderMessage />
      <Faq limit={4} />
      <CtaBand />
    </>
  );
}
