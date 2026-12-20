import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseFilter } from "@/components/ui/CourseFilter";
import { ArrowRightIcon, ClockIcon, COURSE_ICONS } from "@/components/icons";

/**
 * Course cards. Home: heading + first `limit` courses + "see all" link.
 * /courses page: filter tabs + every course (the page has its own H1).
 */
export function Courses({ limit, filter = false, heading = true }: { limit?: number; filter?: boolean; heading?: boolean }) {
  const all = SITE_CONFIG.courses;
  const list = limit ? all.slice(0, limit) : all;
  // Keep heading order valid: under the page H1 card titles are H2, under a section H2 they are H3.
  const Title = heading ? "h3" : "h2";

  return (
    <section
      aria-labelledby={heading ? "courses-title" : undefined}
      aria-label={heading ? undefined : "All courses"}
      className={heading ? "section" : "pb-12 pt-6 md:pb-20 md:pt-10"}
    >
      <div className="container-x">
        {heading ? (
          <SectionHeading
            id="courses-title"
            eyebrow="Courses"
            title="Our Popular Courses"
            subtitle="Whether you are a beginner or a working professional — practical courses for every level."
          />
        ) : null}
        {filter ? <CourseFilter gridId="courses-grid" emptyId="courses-empty" /> : null}

        <ul id="courses-grid" className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {list.map((c) => {
            const Icon = COURSE_ICONS[c.icon];
            return (
              <li key={c.slug} data-course-card data-category={c.category} className="reveal">
                <article className="card card-hover flex h-full flex-col p-4 md:p-6">
                  <div className="flex items-start gap-3 md:block">
                    <div className="flex items-start justify-between md:gap-3">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark md:size-14">
                        <Icon size={24} />
                      </span>
                      <span className="hidden items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-sm font-medium text-dark md:inline-flex">
                        <ClockIcon size={15} />
                        {c.duration}
                      </span>
                    </div>
                    <div className="min-w-0 md:mt-5">
                      <Title className="font-heading text-lg font-semibold leading-snug md:text-[1.375rem]">
                        <Link href={`/courses/${c.slug}`} className="hover:underline md:no-underline">{c.name}</Link>
                      </Title>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-muted md:hidden">
                        <ClockIcon size={14} /> {c.duration}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 flex-1 text-[15px] text-ink-muted md:mt-2 md:text-base">{c.short}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2 md:mt-6 md:flex md:items-center md:gap-3">
                    <Link href={enquireHref(c.slug)} className="btn btn-cta !min-h-11 !px-4 text-sm">
                      Enquire Now
                    </Link>
                    <Link
                      href={`/courses/${c.slug}`}
                      className="btn btn-outline-dark !min-h-11 !px-4 text-sm md:!px-1 md:!shadow-none md:!bg-transparent md:text-cta-from"
                    >
                      Details<span className="sr-only">: {c.name} course</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        {filter ? (
          <p id="courses-empty" hidden className="py-10 text-center text-lg text-ink-muted">No courses found</p>
        ) : null}
        {limit && limit < all.length ? (
          <div className="mt-8 text-center">
            <Link href="/courses" className="btn btn-outline-dark w-full sm:w-auto">
              View All {all.length} Courses <ArrowRightIcon size={18} />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
