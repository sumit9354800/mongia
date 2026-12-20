import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AwardIcon, BriefcaseIcon, CalendarIcon, MonitorIcon, UsersIcon, WrenchIcon } from "@/components/icons";

const FEATURES = [
  { t: "Experienced Trainers", d: "Trainers with industry experience who explain things in simple language.", I: UsersIcon },
  { t: "1 Student 1 Computer", d: "Every student gets their own computer during practicals.", I: MonitorIcon },
  { t: "Practical Training", d: "Less theory, more hands-on work — real assignments and projects.", I: WrenchIcon },
  { t: "Certificate on Completion", d: "Get an institute certificate after completing the course and final test.", I: AwardIcon },
  { t: "Flexible Batches", d: "Morning, Evening and Weekend batches — choose what suits you.", I: CalendarIcon },
  { t: "Placement Guidance", d: "Guidance on resumes, interview preparation and job openings.", I: BriefcaseIcon },
];

export function WhyUs({ showAbout = true }: { showAbout?: boolean }) {
  return (
    <section aria-labelledby="why-title" className="section on-dark bg-dark text-white">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why Us" title="Why Choose Us?" dark />
        {showAbout ? (
          <p className="reveal -mt-4 mb-10 max-w-3xl text-lg text-white/85 md:mx-auto md:mb-12 md:text-center">{SITE_CONFIG.about}</p>
        ) : null}
        <ul className="grid gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {FEATURES.map(({ t, d, I }) => (
            <li
              key={t}
              className="reveal flex gap-4 rounded-[18px] border border-white/12 bg-dark-2 p-4 md:block md:p-6 md:shadow-[var(--shadow-m-dark)]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark md:size-12">
                <I size={22} />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white md:mt-4 md:text-[1.375rem]">{t}</h3>
                <p className="mt-1 text-[15px] text-white/80 md:mt-2 md:text-base">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
