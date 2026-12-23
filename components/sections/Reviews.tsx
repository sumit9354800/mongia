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
                className="w-[86%] shrink-0 rounded-[18px] border-2 border-dark bg-white p-5 shadow-[4px_4px_0_#1B1B1F] md:p-6 md:shadow-[var(--shadow-m)] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                <figure className="flex h-full flex-col">
                  <p role="img" aria-label={`${t.rating} out of 5 stars`} className="text-lg leading-none tracking-[0.15em] text-cta-from">
                    {"★".repeat(t.rating)}
                    <span className="text-dark/25">{"★".repeat(5 - t.rating)}</span>
                  </p>
                  <blockquote className="mt-4 flex-1 text-dark">&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    {t.photo ? (
                      <Image
                        src={t.photo}
                        alt=""
                        width={48}
                        height={48}
                        className="size-12 shrink-0 rounded-full border-2 border-brand-yellow object-cover"
                      />
                    ) : (
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-yellow font-heading font-bold text-dark" aria-hidden="true">
                        {t.name.replace(/[^A-Za-z]/g, "").charAt(0) || "S"}
                      </span>
                    )}
                    <span>
                      <span className="block font-heading font-semibold">{t.name}</span>
                      <span className="block text-sm text-ink-muted">{t.course}</span>
                    </span>
                  </figcaption>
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
