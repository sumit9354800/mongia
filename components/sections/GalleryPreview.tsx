import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/icons";

/** Home-page photo grid (1 large + 4 small) linking to the full gallery. */
export function GalleryPreview() {
  const items = SITE_CONFIG.gallery.filter((g) => g.src).slice(0, 5);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="gallery-preview-title" className="section bg-cream">
      <div className="container-x">
        <SectionHeading id="gallery-preview-title" eyebrow="Gallery" title="Life at Our Institute" />
        <ul className="grid auto-rows-[140px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4 md:gap-5">
          {items.map((g, i) => (
            <li key={g.label} className={`reveal ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <Link
                href="/gallery"
                className="group relative block h-full overflow-hidden rounded-[18px] border border-dark/10"
              >
                <Image
                  src={g.src as string}
                  alt={g.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-3 py-1 font-heading text-[13px] font-semibold text-dark">
                  {g.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href="/gallery" className="btn btn-outline-dark w-full sm:w-auto">
            View Full Gallery <ArrowRightIcon size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
