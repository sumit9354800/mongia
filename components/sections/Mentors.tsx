import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "Meet your trainers" grid. Placeholder data — replace in content/site.ts. */
export function Mentors({ dark = false }: { dark?: boolean }) {
  const T = SITE_CONFIG.trainers;
  return (
    <section aria-labelledby="mentors-title" className={`section ${dark ? "on-dark bg-dark text-white" : ""}`}>
      <div className="container-x">
        <SectionHeading
          id="mentors-title"
          eyebrow="Our trainers"
          title="Learn From Experienced Trainers"
          subtitle="Patient, practical teachers who explain every concept in simple language."
          dark={dark}
        />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {T.map((t, i) => (
            <li key={i} className={`reveal overflow-hidden rounded-[22px] shadow-soft ${dark ? "bg-dark-2" : "border border-dark/10 bg-white"}`}>
              <div className="relative aspect-[4/5] bg-gradient-to-b from-[#ffe6cc] to-[#ffb199]">
                <Image src={t.photo} alt={`${t.name}, ${t.role}`} fill sizes="(min-width: 768px) 270px, 50vw" className="object-cover" />
                <span className="absolute bottom-2 left-2 rounded-full bg-brand-yellow px-2.5 py-1 font-heading text-[12px] font-bold text-dark">
                  {t.experience}
                </span>
              </div>
              <div className="p-3 md:p-4">
                <p className="font-heading font-semibold leading-tight">{t.name}</p>
                <p className={`mt-0.5 text-[13px] ${dark ? "text-white/75" : "text-ink-muted"}`}>{t.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
