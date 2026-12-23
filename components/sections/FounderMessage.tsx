import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";

/** Founder photo + short message. */
export function FounderMessage() {
  const F = SITE_CONFIG.founder;
  return (
    <section aria-labelledby="founder-title" className="section bg-warm">
      <div className="container-x grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <div className="reveal relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rotate-3 rounded-[28px] bg-gradient-to-br from-[#E5352B] via-[#F7941D] to-[#FFE600]" aria-hidden="true" />
          <div className="relative aspect-[7/8] overflow-hidden rounded-[24px] shadow-soft">
            <Image src={F.photo} alt={`${F.name}, ${F.title}`} fill sizes="(min-width: 768px) 380px, 90vw" className="object-cover" />
          </div>
        </div>
        <div className="reveal">
          <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-cta-from">Founder&apos;s message</p>
          <h2 id="founder-title" className="h2">A Note From Our Founder</h2>
          <blockquote className="mt-5 space-y-3 text-[17px] text-dark/85">
            {F.message.map((m) => (
              <p key={m.slice(0, 20)}>{m}</p>
            ))}
          </blockquote>
          <p className="mt-6 font-heading text-lg font-bold">{F.name}</p>
          <p className="text-ink-muted">{F.title}, {SITE_CONFIG.name}</p>
        </div>
      </div>
    </section>
  );
}
