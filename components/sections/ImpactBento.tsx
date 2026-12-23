import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AwardIcon, BookIcon, BriefcaseIcon, UsersIcon } from "@/components/icons";

/** "Our impact" bento grid of coloured number tiles + a photo tile + a guidance strip. */
export function ImpactBento() {
  const S = SITE_CONFIG;
  const [students, courses, years, practical] = S.stats;
  const gallery = S.gallery.filter((g) => g.src).slice(0, 3);
  const n = (s: typeof students, d: string) => (s ? `${s.value}${s.suffix}` : d);

  return (
    <section aria-labelledby="impact-title" className="section">
      <div className="container-x">
        {/* Use only if true — misleading claims can cause legal and trust issues. */}
        <SectionHeading id="impact-title" eyebrow="Our impact" title="Numbers That Speak for Us" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="reveal col-span-2 rounded-[22px] bg-gradient-to-br from-[#C2410C] to-[#B91C1C] p-6 text-white shadow-soft">
              <UsersIcon size={28} className="opacity-90" />
              <p className="mt-3 font-heading text-4xl font-bold md:text-5xl">{n(students, "500+")}</p>
              <p className="mt-1 font-heading font-semibold">Students trained</p>
              <p className="mt-1 text-sm text-white/85">From first-time computer users to job-ready accountants and developers.</p>
            </div>
            <div className="reveal rounded-[22px] bg-gradient-to-br from-[#FFE600] to-[#F7941D] p-5 text-dark shadow-soft">
              <BookIcon size={24} />
              <p className="mt-2 font-heading text-3xl font-bold">{n(courses, "8")}</p>
              <p className="text-sm font-semibold">Job-ready courses</p>
            </div>
            <div className="reveal rounded-[22px] bg-dark p-5 text-white shadow-soft">
              <AwardIcon size={24} className="text-brand-yellow" />
              <p className="mt-2 font-heading text-3xl font-bold">{n(years, "10+")}</p>
              <p className="text-sm font-semibold text-white/85">Years of teaching</p>
            </div>
          </div>

          <div className="reveal relative overflow-hidden rounded-[22px] border border-dark/10 bg-cream p-5 shadow-soft md:p-6">
            <div className="grid grid-cols-3 gap-2">
              {gallery.map((g, i) => (
                <div key={g.label} className={`relative aspect-square overflow-hidden rounded-2xl ${i === 1 ? "translate-y-4" : ""}`}>
                  <Image src={g.src as string} alt={g.alt} fill sizes="(min-width: 768px) 180px, 30vw" className="object-cover" />
                </div>
              ))}
            </div>
            <p className="mt-8 text-center font-heading text-4xl font-bold text-dark md:text-5xl">{n(practical, "100%")}</p>
            <p className="text-center font-heading font-semibold">Practical, hands-on training</p>
            <p className="mt-1 text-center text-sm text-ink-muted">One computer per student in every class.</p>
          </div>
        </div>

        <div className="reveal mt-4 grid items-center gap-4 overflow-hidden rounded-[22px] border border-dark/10 bg-white shadow-soft md:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center gap-3 bg-brand-yellow px-5 py-4 md:h-full">
            <BriefcaseIcon size={26} />
            <p className="font-heading font-bold leading-tight">Career &amp; placement guidance</p>
          </div>
          <p className="px-5 text-[15px] text-ink-muted md:px-0">
            Resume writing, interview practice and job-opening updates for every student who completes a course.
          </p>
          <div className="px-5 pb-5 md:pb-0 md:pr-5">
            <Link href={enquireHref("demo")} className="btn btn-cta w-full !min-h-11 text-sm md:w-auto">
              Talk to a counsellor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
