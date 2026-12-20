import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "Gallery",
  description: `${SITE_CONFIG.name} — photos of our computer lab, classes and students — ${SITE_CONFIG.seoCity}.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Institute"
        subtitle="A glimpse of our labs, classes and students. Tap a photo to view it larger."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />
      <Gallery heading={false} />
      <CtaBand title="Come and see the lab for yourself" />
    </>
  );
}
