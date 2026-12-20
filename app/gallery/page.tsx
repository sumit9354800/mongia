import { SITE_CONFIG } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata = pageMetadata({
  title: "Gallery",
  description: `${SITE_CONFIG.name} ki computer lab, classes aur students ki photos — ${SITE_CONFIG.seoCity}.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Hamara Institute"
        subtitle="Labs, classes aur students ki kuch jhalkiyan. Photo par tap karke badi karein."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />
      <Gallery heading={false} />
      <CtaBand title="Lab khud aakar dekhiye" />
    </>
  );
}
