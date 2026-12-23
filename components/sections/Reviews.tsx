import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewsScroller } from "@/components/ui/ReviewsScroller";

// Replace with real student reviews (with permission). No Review schema is output for these.
export function Reviews() {
  const items = SITE_CONFIG.testimonials;
  return (
    <section aria-labelledby="reviews-title" className="section">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="What Our Students Say" />
        <div className="reveal">
          <ul
            id="reviews-row"
            tabIndex={0}
            aria-label="Student reviews — swipe sideways for more"
            className="snap-row -mx-4 flex gap-5 overflow-x-auto px-4 pb-4 pt-1 sm:mx-0 sm:px-1"
          >
            {items.map((t, i) => (
              <li
                key={i}
                className="w-[84%] shrink-0 overflow-hidden rounded-[20px] border border-dark/10 bg-white p-5 shadow-soft md:p-6 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                <figure className="flex h-full flex-col">
                  {t.photo ? (
                    <div className="relative -mx-5 -mt-5 mb-4 aspect-[16/10] overflow-hidden md:-mx-6 md:-mt-6">
                      <Image src={t.photo.replace("w=160&h=160", "w=600&h=375")} alt="" fill sizes="(min-width: 1024px) 380px, 86vw" className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent" aria-hidden="true" />
                      <figcaption className="absolute bottom-3 left-4 text-white">
                        <span className="block font-heading font-semibold">{t.name}</span>
                        <span className="block text-sm text-white/85">{t.course}</span>
                      </figcaption>
                    </div>
                  ) : null}
                  <p role="img" aria-label={`${t.rating} out of 5 stars`} className="text-lg leading-none tracking-[0.15em] text-cta-from">
                    {"★".repeat(t.rating)}
                    <span className="text-dark/25">{"★".repeat(5 - t.rating)}</span>
                  </p>
                  <blockquote className="mt-3 flex-1 text-dark">&ldquo;{t.text}&rdquo;</blockquote>
                  {t.photo ? null : (
                    <figcaption className="mt-4">
                      <span className="block font-heading font-semibold">{t.name}</span>
                      <span className="block text-sm text-ink-muted">{t.course}</span>
                    </figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
          <ReviewsScroller targetId="reviews-row" />
        </div>
      </div>
    </section>
  );
}
