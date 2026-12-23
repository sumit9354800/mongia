import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { ArrowRightIcon, COURSE_ICONS } from "@/components/icons";

/** Deep gradient band: heading on the left, one white card per course category. */
export function CareerDomains() {
  const S = SITE_CONFIG;
  return (
    <section aria-labelledby="domains-title" className="band-deep on-dark relative overflow-hidden py-14 text-white md:py-20">
      <div className="hex-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-8 lg:grid-cols-[0.9fr_2fr] lg:items-center lg:gap-12">
        <div className="reveal">
          <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-brand-yellow">Career domains</p>
          <h2 id="domains-title" className="h2 text-white">Explore Top Career Paths</h2>
          <p className="mt-4 text-white/85">
            Not sure where to start? Choose an area you enjoy — every path has a beginner-friendly course and a free demo
            class.
          </p>
          <Link href="/courses" className="btn mt-6 hidden bg-white text-dark lg:inline-flex">
            See all courses <ArrowRightIcon size={18} />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {S.categories.map((c) => {
            const Icon = COURSE_ICONS[c.icon];
            const count = S.courses.filter((x) => x.category === c.id).length;
            return (
              <li key={c.id} className="reveal">
                <Link
                  href={`/courses?category=${c.id}`}
                  className="card card-hover flex h-full flex-col items-start gap-3 p-4 text-dark md:p-5"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffe6cc] to-[#ffd2b3] text-cta-from">
                    <Icon size={24} />
                  </span>
                  <span className="font-heading text-[15px] font-semibold leading-snug md:text-base">{c.label}</span>
                  <span className="hidden text-sm text-ink-muted sm:block">{c.blurb}</span>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-cta-from">
                    {count} {count === 1 ? "course" : "courses"} <ArrowRightIcon size={15} />
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="reveal">
            <Link
              href="/courses"
              className="flex h-full min-h-32 flex-col items-start justify-center gap-2 rounded-[20px] border border-white/30 p-4 font-heading font-semibold text-white md:p-5"
            >
              View all courses <ArrowRightIcon size={18} />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
