import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { PLACEHOLDER_BG } from "@/lib/placeholders";
import { ImageIcon } from "@/components/icons";

/** Aspect ratios for placeholder tiles (reserved space → zero CLS). */
const RATIOS = ["4 / 5", "1 / 1", "4 / 3", "3 / 4", "1 / 1", "4 / 3"];

export function Gallery({ heading = true }: { heading?: boolean }) {
  const items = SITE_CONFIG.gallery;
  return (
    <section
      aria-labelledby={heading ? "gallery-title" : undefined}
      aria-label={heading ? undefined : "Photo gallery"}
      className={heading ? "section bg-cream" : "pb-12 pt-6 md:pb-20 md:pt-10"}
    >
      <div className="container-x">
        {heading ? (
          <SectionHeading id="gallery-title" eyebrow="Gallery" title="Hamara Institute" subtitle="Labs, classes aur students ki kuch jhalkiyan." />
        ) : null}
        <div id="gallery-grid" className="masonry">
          {items.map((g, i) => (
            <button
              key={g.label + i}
              type="button"
              data-gallery-index={i}
              aria-label={`${g.label} — photo badi karke dekhein`}
              aria-haspopup="dialog"
              className="reveal group relative block w-full overflow-hidden rounded-[18px] border-2 border-dark text-left shadow-[var(--shadow-m)]"
              style={g.src ? undefined : { aspectRatio: RATIOS[i % RATIOS.length] }}
            >
              {g.src && g.width && g.height ? (
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 1024px) 380px, 50vw"
                  placeholder={g.blurDataURL ? "blur" : "empty"}
                  blurDataURL={g.blurDataURL}
                  className="h-auto w-full"
                />
              ) : (
                <span
                  className="flex h-full w-full flex-col items-center justify-center gap-3 p-4"
                  style={{ backgroundImage: PLACEHOLDER_BG[i % PLACEHOLDER_BG.length] }}
                  role="img"
                  aria-label={g.alt}
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-white/90 text-dark">
                    <ImageIcon size={22} />
                  </span>
                </span>
              )}
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 font-heading text-sm font-semibold text-dark">
                {g.label}
              </span>
            </button>
          ))}
        </div>
        <GalleryLightbox items={items} gridId="gallery-grid" />
      </div>
    </section>
  );
}
