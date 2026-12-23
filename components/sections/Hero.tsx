import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { AwardIcon, BookIcon, CheckIcon, SparkleIcon, UsersIcon } from "@/components/icons";

/**
 * Hero — gradient band with a collage of student/trainer photos and floating
 * course tags. The H1 stays the largest element (fast LCP): every photo in the
 * collage is small, so none of them becomes the LCP element.
 */

// Circle positions in the collage (percent of the square box): left, top, size.
const BUBBLES: [number, number, number][] = [
  [33, 27, 34],
  [6, 6, 22],
  [62, 2, 20],
  [79, 29, 18],
  [2, 47, 19],
  [62, 57, 25],
  [27, 69, 20],
  [86, 72, 13],
];
const TAGS: { label: string; left: number; top: number }[] = [
  { label: "Tally + GST", left: 46, top: 13 },
  { label: "Advanced Excel", left: 0, top: 33 },
  { label: "Python", left: 72, top: 50 },
  { label: "Web Design", left: 40, top: 90 },
];

export function Hero() {
  const S = SITE_CONFIG;
  const [students, courses, years] = S.stats;
  const faces = [
    S.photos.hero.src,
    ...S.trainers.map((t) => t.photo),
    ...S.testimonials.map((t) => t.photo).filter((p): p is string => Boolean(p)),
  ];

  const chips = [
    { I: UsersIcon, v: students ? `${students.value}${students.suffix}` : "500+", l: "Students trained" },
    { I: BookIcon, v: courses ? `${courses.value}` : "8", l: "Job-ready courses" },
    { I: AwardIcon, v: years ? `${years.value}${years.suffix}` : "10+", l: "Years of teaching" },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      data-dark-hero
      className="band-hero on-dark relative overflow-x-clip pb-12 pt-[calc(var(--header-h)+1.5rem)] text-white md:pb-20 md:pt-[calc(var(--header-h)+3.5rem)]"
    >
      <div className="hex-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium backdrop-blur md:text-sm">
            <SparkleIcon size={15} className="text-brand-yellow" />
            {S.address.locality}&apos;s practical computer institute
          </p>

          <h1 id="hero-title" className="h1 mt-5 text-white">
            Computer Seekho, <span className="text-gradient">Career</span> Banao
          </h1>

          <p className="mt-4 max-w-xl text-[17px] text-white/85 md:text-xl">
            Hands-on courses in Tally, Excel, Python, Web Design and more — small batches, one computer per student,
            and trainers who actually have time for you.
          </p>

          <ul className="mt-7 grid grid-cols-3 gap-2 sm:max-w-lg sm:gap-3" aria-label="Highlights">
            {chips.map(({ I, v, l }) => (
              <li key={l} className="flex flex-col gap-1.5 rounded-2xl border border-white/12 bg-white/8 p-3 backdrop-blur sm:flex-row sm:items-center sm:gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark">
                  <I size={18} />
                </span>
                <span className="leading-tight">
                  <span className="block font-heading text-lg font-bold">{v}</span>
                  <span className="block text-[12px] text-white/75 sm:text-[13px]">{l}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-7 grid gap-3 sm:flex">
            <Link href={enquireHref("demo")} className="btn btn-cta text-base">
              Book a Free Demo
            </Link>
            <Link href="/courses" className="btn bg-white text-base text-dark">
              Explore Courses
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
            {["Certified trainers", "Practical labs", "Installments available"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon size={16} className="text-brand-yellow" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo collage */}
        <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[520px]" aria-hidden="true">
          <div className="absolute inset-[12%] rounded-full border border-dashed border-white/20" />
          <div className="absolute inset-[26%] rounded-full bg-[radial-gradient(circle,rgba(247,148,29,.35),transparent_70%)]" />
          {BUBBLES.map(([left, top, size], i) => {
            const src = faces[i % faces.length];
            if (!src) return null;
            return (
              <div
                key={i}
                className={`absolute overflow-hidden rounded-full border-[3px] border-white/90 shadow-[0_12px_30px_-8px_rgba(0,0,0,.5)] ${i % 3 === 1 ? "float-a" : i % 3 === 2 ? "float-b" : ""}`}
                style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, height: `${size}%` }}
              >
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 180px, 120px" className="object-cover" />
              </div>
            );
          })}
          {TAGS.map((t) => (
            <span
              key={t.label}
              className="absolute whitespace-nowrap rounded-full bg-white px-3 py-1.5 font-heading text-[12px] font-semibold text-dark shadow-lg sm:text-[13px]"
              style={{ left: `${t.left}%`, top: `${t.top}%` }}
            >
              {t.label}
            </span>
          ))}
          <SparkleIcon size={22} className="absolute left-[92%] top-[8%] text-brand-yellow" />
          <SparkleIcon size={16} className="absolute left-[18%] top-[94%] text-brand-orange" />
        </div>
      </div>
    </section>
  );
}
