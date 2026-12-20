import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqSchema } from "@/lib/seo";
import { ArrowRightIcon } from "@/components/icons";

/** FAQ list. Full list + FAQPage schema on /faq; a short preview elsewhere. */
export function Faq({ limit, heading = true }: { limit?: number; heading?: boolean }) {
  const faqs = limit ? SITE_CONFIG.faqs.slice(0, limit) : SITE_CONFIG.faqs;
  return (
    <section
      aria-labelledby={heading ? "faq-title" : undefined}
      aria-label={heading ? undefined : "Questions and answers"}
      className={heading ? "section bg-cream" : "pb-12 pt-6 md:pb-20 md:pt-10"}
    >
      <div className="container-x max-w-3xl">
        {heading ? <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently Asked Questions" /> : null}
        <FaqAccordion faqs={faqs} level={heading ? 3 : 2} />
        {limit ? (
          <div className="mt-6 text-center">
            <Link href="/faq" className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-cta-from">
              See all questions <ArrowRightIcon size={18} />
            </Link>
          </div>
        ) : (
          <JsonLd data={faqSchema()} />
        )}
      </div>
    </section>
  );
}
