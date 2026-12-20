import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  { t: "Enquiry", d: "Call, WhatsApp ya form se apna course aur time batayein." },
  { t: "Free Demo Class", d: "Ek free class attend karein, trainer aur lab dekhein." },
  { t: "Admission", d: "Batch chunein, simple documents ke saath admission lein." },
  { t: "Certificate", d: "Course aur final test complete karke certificate paayein." },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="section">
      <div className="container-x">
        <SectionHeading id="process-title" eyebrow="Process" title="Admission Kaise Lein?" />
        <ol className="relative grid gap-6 md:grid-cols-4 md:gap-6">
          {/* Gradient line: vertical on mobile, horizontal on desktop */}
          <span className="process-line absolute bottom-6 left-[22px] top-6 w-1 rounded-full md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:top-[26px] md:h-1 md:w-auto" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="reveal relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-dark bg-brand-yellow font-heading text-lg font-bold text-dark md:size-14 md:text-xl">
                {i + 1}
              </span>
              <div>
                <h3 className="h3">{s.t}</h3>
                <p className="mt-1.5 text-ink-muted">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
