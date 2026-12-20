import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Courses } from "@/components/sections/Courses";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: `Computer Courses in ${SITE_CONFIG.seoCity}`,
  description: `Basic Computer, MS Office, Advanced Excel, Tally Prime + GST, Web Designing, Python, Graphic Design aur Typing courses — ${SITE_CONFIG.name}, ${SITE_CONFIG.seoCity}.`,
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <PageHero
        title="Hamare Courses"
        subtitle="Apne level aur goal ke hisaab se course chunein. Har course mein practical training aur free demo class."
        crumbs={[{ name: "Courses", path: "/courses" }]}
      />
      <Courses filter heading={false} />
      <CtaBand title="Kaunsa course sahi rahega? Hum batayenge" />
    </>
  );
}
