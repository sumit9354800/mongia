import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Courses } from "@/components/sections/Courses";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: `Computer Courses in ${SITE_CONFIG.seoCity}`,
  description: `Basic Computer, MS Office, Advanced Excel, Tally Prime + GST, Web Designing, Python, Graphic Design and Typing courses — ${SITE_CONFIG.name}, ${SITE_CONFIG.seoCity}.`,
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <PageHero
        title="Our Courses"
        subtitle="Choose a course that matches your level and goals. Every course includes practical training and a free demo class."
        crumbs={[{ name: "Courses", path: "/courses" }]}
      />
      <Courses filter heading={false} />
      <CtaBand title="Not sure which course is right? We'll help you choose" />
    </>
  );
}
