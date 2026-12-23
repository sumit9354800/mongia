import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { courseSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { RingAccent } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, BriefcaseIcon, CalendarIcon, CheckIcon, ClockIcon, COURSE_ICONS } from "@/components/icons";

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

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const S = SITE_CONFIG;
  const Icon = COURSE_ICONS[course.icon];
  const related = S.courses
    .filter((c) => c.slug !== course.slug)
    .sort((a, b) => Number(b.category === course.category) - Number(a.category === course.category))
    .slice(0, 3);

  return (
    <>
      <section aria-labelledby="course-title" className="bg-cream pb-10 pt-[calc(var(--header-h)+1rem)] md:pb-20 md:pt-[calc(var(--header-h)+1.5rem)]">
        <div className="container-x">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
              <li><Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/courses" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Courses</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="font-medium text-dark">{course.name}</li>
            </ol>
          </nav>

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="flex size-16 items-center justify-center rounded-full border-2 border-dark bg-brand-yellow text-dark">
                <Icon size={30} />
              </span>
              <h1 id="course-title" className="h1 mt-5 text-dark">
                {course.name} Course in <span className="text-cta-from">{S.seoCity}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-ink-muted">{course.short}</p>
            </div>

            <aside className="card p-6" aria-label="Course summary">
              <dl className="grid gap-4">
                <div className="flex items-center gap-3">
                  <ClockIcon size={22} className="text-cta-from" />
                  <dt className="sr-only">Duration</dt>
                  <dd><span className="font-semibold">Duration:</span> {course.duration}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-heading text-lg font-bold text-cta-from" aria-hidden="true">₹</span>
                  <dt className="sr-only">Fee</dt>
                  <dd><span className="font-semibold">Fee:</span> {course.fee} <span className="block text-sm text-ink-muted">{course.feeNote}</span></dd>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarIcon size={22} className="text-cta-from" />
                  <dt className="sr-only">Batches</dt>
                  <dd><span className="font-semibold">Batches:</span> {course.batches.join(", ")}</dd>
                </div>
              </dl>
              <Link href={enquireHref(course.slug)} className="btn btn-cta mt-6 w-full">
                Book a Free Demo
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-course" className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[20px] border-2 border-dark shadow-[4px_4px_0_#1B1B1F] md:shadow-[var(--shadow-m)]">
              <Image
                src={course.image}
                alt={`${course.name} course at ${S.name}`}
                fill
                sizes="(min-width: 1200px) 680px, (min-width: 1024px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
            <h2 id="about-course" className="h2 flex items-center gap-3">
              <RingAccent /> About this Course
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-dark md:text-lg">{course.long}</p>

            <h2 className="h2 mt-12 flex items-center gap-3">
              <RingAccent /> Syllabus
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.syllabus.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl bg-cream p-4">
                  <CheckIcon size={20} className="mt-0.5 shrink-0 text-cta-from" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="on-dark rounded-[20px] bg-dark p-6 text-white shadow-[var(--shadow-m-dark)]">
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
              <Link href={enquireHref(course.slug)} className="btn btn-cta mt-6 w-full">
                Book a Free Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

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

      <JsonLd data={courseSchema(course)} />
    </>
  );
}
