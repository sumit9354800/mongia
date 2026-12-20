import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Courses } from "@/components/sections/Courses";
import { WhyUs } from "@/components/sections/WhyUs";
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
      <WhyUs showAbout={false} />
      <Process />
      <Reviews />
      <Faq limit={4} />
      <CtaBand />
    </>
  );
}
