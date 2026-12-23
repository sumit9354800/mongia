import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabSwitcher } from "@/components/ui/TabSwitcher";
import { AwardIcon, CalendarIcon, ClockIcon, StarIcon, UsersIcon } from "@/components/icons";

const FEATURED = ["tally-prime-gst", "advanced-excel", "web-designing", "python-programming", "basic-computer-ccc"];

/** "Most popular programs": tabs + one big course card per tab (all cards in the HTML). */
export function FeaturedCourses() {
  const courses = FEATURED.map((slug) => SITE_CONFIG.courses.find((c) => c.slug === slug)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c),
  );
  const group = "featured";

  return (
    <section aria-labelledby="featured-title" className="section dot-pattern bg-warm">
      <div className="container-x">
        <SectionHeading
          id="featured-title"
          eyebrow="Most popular"
          title="Find the Right Course for You"
          subtitle="Pick a program to see what you'll learn, the tools you'll use and how long it takes."
        />
        <TabSwitcher group={group} label="Popular courses" tabs={courses.map((c) => ({ id: c.slug, label: c.name }))} />

        {courses.map((c, i) => (
          <div
            key={c.slug}
            id={`panel-${group}-${c.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${group}-${c.slug}`}
            data-tabpanel={c.slug}
            data-group={group}
            data-active={i === 0 ? "true" : "false"}
            className="card mb-6 grid overflow-hidden md:grid-cols-[1fr_1.1fr]"
          >
            <div className="relative min-h-56 bg-gradient-to-br from-[#ffe6cc] via-[#ffd2b3] to-[#ffb199] p-5 md:min-h-full md:p-8">
              <div className="relative h-full min-h-48 overflow-hidden rounded-2xl shadow-soft">
                <Image src={c.image} alt={`${c.name} class`} fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
              </div>
              {c.bestseller ? (
                <span className="absolute left-8 top-8 rounded-full bg-brand-yellow px-3 py-1 font-heading text-[13px] font-bold text-dark shadow md:left-11 md:top-11">
                  ★ Bestseller
                </span>
              ) : null}
            </div>

            <div className="flex flex-col p-5 md:p-8">
              <p className="flex items-center gap-1.5 text-sm font-medium text-ink-muted">
                <span className="flex text-brand-orange" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, k) => (
                    <StarIcon key={k} size={15} />
                  ))}
                </span>
                Loved by our students
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold leading-tight md:text-3xl">{c.name}</h3>
              <p className="mt-2 text-ink-muted">{c.short}</p>

              <ul className="mt-4 flex flex-wrap gap-2 text-[13px] font-medium">
                <li className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1"><CalendarIcon size={14} /> {c.batches.join(" · ")}</li>
                <li className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1"><UsersIcon size={14} /> Classroom, small batch</li>
                <li className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1"><AwardIcon size={14} /> Certificate</li>
              </ul>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-muted">Tools you&apos;ll learn</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {c.tools.map((t) => (
                  <li key={t} className="rounded-lg border border-dark/10 bg-white px-2.5 py-1 font-heading text-[13px] font-semibold text-dark">
                    {t}
                  </li>
                ))}
              </ul>

              <dl className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#fff1e6] p-3">
                  <dt className="flex items-center gap-1.5 text-[13px] text-ink-muted"><ClockIcon size={14} /> Duration</dt>
                  <dd className="font-heading text-lg font-bold">{c.duration}</dd>
                </div>
                <div className="rounded-xl bg-[#fff8d6] p-3">
                  <dt className="text-[13px] text-ink-muted">Course fee</dt>
                  <dd className="font-heading text-lg font-bold">{c.fee}</dd>
                </div>
              </dl>

              <div className="mt-6 grid grid-cols-2 gap-3 md:mt-auto md:pt-6">
                <Link href={enquireHref(c.slug)} className="btn btn-cta !px-4 text-sm">
                  Enquire Now
                </Link>
                <Link href={`/courses/${c.slug}`} className="btn btn-outline-dark !px-4 text-sm">
                  View Course<span className="sr-only">: {c.name}</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
