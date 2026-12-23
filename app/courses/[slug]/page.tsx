import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { courseSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { RingAccent } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Mentors } from "@/components/sections/Mentors";
import { Reviews } from "@/components/sections/Reviews";
import { Faq } from "@/components/sections/Faq";
import { Logo } from "@/components/ui/Logo";
import {
  ArrowRightIcon,
  AwardIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  COURSE_ICONS,
  PhoneIcon,
  SparkleIcon,
  UsersIcon,
} from "@/components/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return SITE_CONFIG.courses.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const getCourse = (slug: string) => SITE_CONFIG.courses.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  const title = `${course.name} Course in ${SITE_CONFIG.seoCity}`;
  const description = `${course.short} Duration: ${course.duration}. ${course.batches.join(", ")} batches. Free demo class — ${SITE_CONFIG.name}.`;
  const url = `/courses/${course.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", url, title: `${title} | ${SITE_CONFIG.name}`, description, siteName: SITE_CONFIG.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

const HIGHLIGHT_TINTS = [
  "from-[#ffe9d6] to-[#ffd4b8]",
  "from-[#fff6c7] to-[#ffe58a]",
  "from-[#ffe0dc] to-[#ffc2b8]",
  "from-[#f1ece6] to-[#e4dbd1]",
];

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const S = SITE_CONFIG;
  const Icon = COURSE_ICONS[course.icon];
  const category = S.categories.find((c) => c.id === course.category);
  const related = S.courses
    .filter((c) => c.slug !== course.slug)
    .sort((a, b) => Number(b.category === course.category) - Number(a.category === course.category))
    .slice(0, 3);

  const facts = [
    { I: ClockIcon, l: "Duration", v: course.duration },
    { I: CalendarIcon, l: "Batches", v: course.batches.join(" · ") },
    { I: UsersIcon, l: "Mode", v: "Classroom" },
    { I: AwardIcon, l: "Certificate", v: "Included" },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="course-title"
        data-dark-hero
        className="band-hero on-dark relative overflow-hidden pb-12 pt-[calc(var(--header-h)+1rem)] text-white md:pb-20 md:pt-[calc(var(--header-h)+2rem)]"
      >
        <div className="hex-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
              <li><Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/courses" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Courses</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="font-medium text-white">{course.name}</li>
            </ol>
          </nav>

          <div className="mt-3 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <div className="flex flex-wrap gap-2">
                {course.bestseller ? (
                  <span className="rounded-full bg-brand-yellow px-3 py-1 font-heading text-[13px] font-bold text-dark">★ Bestseller</span>
                ) : null}
                {category ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[13px] font-medium">
                    <Icon size={14} /> {category.label}
                  </span>
                ) : null}
              </div>
              <h1 id="course-title" className="h1 mt-4 text-white">
                {course.name} Course in <span className="text-gradient">{S.seoCity}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-[17px] text-white/85 md:text-lg">{course.short}</p>

              <dl className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {facts.map(({ I, l, v }) => (
                  <div key={l} className="rounded-2xl border border-white/12 bg-white/8 p-3 backdrop-blur">
                    <dt className="flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-white/70">
                      <I size={14} className="text-brand-yellow" /> {l}
                    </dt>
                    <dd className="mt-1 font-heading text-[15px] font-semibold leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 grid gap-3 sm:flex">
                <Link href={enquireHref(course.slug)} className="btn btn-cta">Book a Free Demo</Link>
                <a href={`tel:${S.phoneTel}`} className="btn bg-white text-dark">
                  <PhoneIcon size={18} /> Talk to a counsellor
                </a>
              </div>
            </div>

            <aside aria-label="Course summary" className="relative">
              <div className="overflow-hidden rounded-[24px] bg-white text-dark shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={course.image}
                    alt={`${course.name} course at ${S.name}`}
                    fill
                    preload
                    sizes="(min-width: 1200px) 460px, (min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[13px] text-ink-muted">Course fee</p>
                      <p className="font-heading text-2xl font-bold">{course.fee}</p>
                    </div>
                    <span className="rounded-full bg-cream px-3 py-1 text-[13px] font-medium">{course.feeNote}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3 border-t border-dark/10 pt-4">
                    <div className="flex -space-x-3">
                      {S.trainers.slice(0, 3).map((t, i) => (
                        <span key={i} className="relative size-10 overflow-hidden rounded-full border-2 border-white">
                          <Image src={t.photo} alt="" fill sizes="40px" className="object-cover" />
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-ink-muted">Taught by experienced, patient trainers</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── What makes it special ────────────────────────────────────────── */}
      <section aria-labelledby="special-title" className="section dot-pattern bg-warm">
        <div className="container-x">
          <div className="mb-8 text-center md:mb-12">
            <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-cta-from">Why this course</p>
            <h2 id="special-title" className="h2">What Makes This Course Special</h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-6">
            {course.highlights.map((h, i) => (
              <li
                key={h.title}
                className={`reveal relative overflow-hidden rounded-[22px] bg-gradient-to-br p-6 shadow-soft ${HIGHLIGHT_TINTS[i % 4]} ${
                  i === 0 || i === 3 ? "md:col-span-4" : "md:col-span-2"
                }`}
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-white/80 font-heading font-bold text-cta-from">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold">{h.title}</h3>
                <p className="mt-1.5 max-w-md text-dark/80">{h.text}</p>
                {i === 0 ? (
                  <SparkleIcon size={90} className="pointer-events-none absolute -bottom-4 -right-4 text-white/60" />
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── About + curriculum + tools ───────────────────────────────────── */}
      <section aria-labelledby="about-course" className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <h2 id="about-course" className="h2 flex items-center gap-3">
              <RingAccent /> About this Course
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-dark md:text-lg">{course.long}</p>

            <h2 className="h2 mt-12 flex items-center gap-3">
              <RingAccent /> Course Curriculum
            </h2>
            <p className="mt-2 text-ink-muted">{course.syllabus.length} modules · {course.duration}</p>
            <ol className="mt-5 space-y-3">
              {course.syllabus.map((item, i) => (
                <li key={item}>
                  <details className="group rounded-2xl border border-dark/10 bg-white shadow-soft" open={i === 0}>
                    <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-4 py-3 md:px-5">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2410C] to-[#B91C1C] font-heading text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="flex-1 font-heading font-semibold">
                        <span className="block text-[12px] font-medium uppercase tracking-wider text-ink-muted">Module {i + 1}</span>
                        {item}
                      </span>
                      <ChevronDownIcon size={20} className="shrink-0 text-cta-from transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="px-4 pb-4 text-[15px] text-ink-muted md:px-5 md:pl-[4.25rem]">
                      Classroom teaching followed by hands-on practice on your own computer, with an assignment to
                      check your understanding of {item.split("—")[0]?.trim().toLowerCase()}.
                    </p>
                  </details>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h2 className="font-heading text-xl font-bold">Tools You&apos;ll Master</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {course.tools.map((t) => (
                  <li key={t} className="rounded-xl bg-cream px-3 py-2 font-heading text-sm font-semibold">{t}</li>
                ))}
              </ul>
            </div>
            <div className="on-dark rounded-[20px] bg-dark p-6 text-white shadow-soft">
              <h2 className="flex items-center gap-3 font-heading text-xl font-bold">
                <BriefcaseIcon className="text-brand-yellow" /> Career Options
              </h2>
              <ul className="mt-4 space-y-2.5">
                {course.careerOptions.map((c) => (
                  <li key={c} className="flex gap-2.5 text-white/90">
                    <ArrowRightIcon size={18} className="mt-1 shrink-0 text-brand-yellow" />
                    {c}
                  </li>
                ))}
              </ul>
              <Link href={enquireHref(course.slug)} className="btn btn-cta mt-6 w-full">Book a Free Demo</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Certificate ──────────────────────────────────────────────────── */}
      <section aria-labelledby="cert-title" className="section bg-cream">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <div className="reveal">
            <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-cta-from">Certification</p>
            <h2 id="cert-title" className="h2">Get Certified and Stand Out</h2>
            <ul className="mt-5 space-y-3">
              {[
                "Institute certificate on completing the course and final test",
                "Add it to your resume and LinkedIn profile",
                "Show real projects and assignments in interviews",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow">
                    <CheckIcon size={14} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            {/* [Certification/recognition details] — add only if true. */}
          </div>
          {/* Sample certificate drawn in CSS (no image needed) */}
          <div className="reveal mx-auto w-full max-w-md" aria-hidden="true">
            <div className="rotate-[-2deg] rounded-[18px] bg-gradient-to-br from-[#E5352B] via-[#F7941D] to-[#FFE600] p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,.45)]">
              <div className="rounded-[12px] bg-white p-6 text-center">
                <div className="flex justify-center"><Logo size={48} /></div>
                <p className="mt-2 font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-muted">Certificate of Completion</p>
                <p className="mt-4 text-sm text-ink-muted">This is to certify that</p>
                <p className="mt-1 font-heading text-2xl font-bold">Your Name</p>
                <p className="mt-2 text-sm text-ink-muted">has successfully completed the course</p>
                <p className="mt-1 font-heading text-lg font-bold text-cta-from">{course.name}</p>
                <div className="mt-6 flex items-end justify-between text-left text-[11px] text-ink-muted">
                  <span className="border-t border-dark/30 pt-1">Director</span>
                  <AwardIcon size={34} className="text-brand-orange" />
                  <span className="border-t border-dark/30 pt-1">{S.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Mentors dark />
      <Reviews />
      <Faq limit={4} />

      {/* ── Related ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="related-title" className="section bg-cream">
        <div className="container-x">
          <h2 id="related-title" className="h2 flex items-center gap-3">
            <RingAccent /> Related Courses
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => {
              const RIcon = COURSE_ICONS[r.icon];
              return (
                <li key={r.slug}>
                  <Link href={`/courses/${r.slug}`} className="card card-hover flex h-full flex-col overflow-hidden">
                    <span className="relative block aspect-[2/1]">
                      <Image src={r.image} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="flex flex-1 flex-col p-5 md:p-6">
                      <span className="flex size-11 items-center justify-center rounded-full bg-brand-yellow text-dark">
                        <RIcon size={20} />
                      </span>
                      <span className="h3 mt-3 block">{r.name} Course</span>
                      <span className="mt-2 block flex-1 text-ink-muted">{r.short}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-cta-from">
                        {r.duration} · View details <ArrowRightIcon size={16} />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand title={`Start your ${course.name} journey`} course={course.slug} />

      <JsonLd data={courseSchema(course)} />
    </>
  );
}
