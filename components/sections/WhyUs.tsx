import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AwardIcon, BriefcaseIcon, CalendarIcon, MonitorIcon, UsersIcon, WrenchIcon } from "@/components/icons";

const FEATURES = [
  { t: "Experienced Trainers", d: "Industry experience wale trainers jo aasaan Hinglish mein samjhate hain.", I: UsersIcon },
  { t: "1 Student 1 Computer", d: "Practical ke time har student ko apna alag computer milta hai.", I: MonitorIcon },
  { t: "Practical Training", d: "Theory kam, haath se kaam zyada — real assignments aur projects.", I: WrenchIcon },
  { t: "Certificate on Completion", d: "Course aur final test complete karne par institute certificate.", I: AwardIcon },
  { t: "Flexible Batches", d: "Morning, Evening aur Weekend batches — apni suvidha se chunein.", I: CalendarIcon },
  { t: "Placement Guidance", d: "Resume, interview preparation aur job openings mein guidance.", I: BriefcaseIcon },
];

export function WhyUs({ showAbout = true }: { showAbout?: boolean }) {
  return (
    <section aria-labelledby="why-title" className="section on-dark bg-dark text-white">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why Us" title="Kyun Choose Karein Hume?" dark />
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
