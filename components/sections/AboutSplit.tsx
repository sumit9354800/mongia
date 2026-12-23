import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { RingAccent } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

const POINTS = ["Small batches", "One computer per student", "Morning, Evening & Weekend batches", "Free demo class"];

/** Photo + about text. On home it links to /about; on /about it is the intro. */
export function AboutSplit({ link = true }: { link?: boolean }) {
  const S = SITE_CONFIG;
  return (
    <section aria-labelledby="about-split-title" className="section">
      <div className="container-x grid items-center gap-8 md:gap-12 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border-2 border-dark shadow-[4px_4px_0_#1B1B1F] md:shadow-[var(--shadow-m)]">
            <Image
              src={S.photos.about.src}
              alt={S.photos.about.alt}
              fill
              sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 right-4 rounded-2xl border-2 border-dark bg-brand-yellow px-4 py-2.5 font-heading text-dark shadow-[4px_4px_0_#1B1B1F]">
            <span className="block text-2xl font-bold leading-none">{S.stats[2]?.value ?? 10}+</span>
            <span className="text-sm font-semibold">Years of teaching</span>
          </div>
        </div>

        <div className="reveal">
          <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-cta-from">About Us</p>
          <h2 id="about-split-title" className="h2 flex items-center gap-3">
            <RingAccent className="hidden sm:block" /> Learn by doing, not just reading
          </h2>
          <p className="mt-4 text-[17px] text-ink-muted">{S.about}</p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2.5 font-medium">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark">
                  <CheckIcon size={14} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          {link ? (
            <Link href="/about" className="btn btn-outline-dark mt-7 w-full sm:w-auto">
              More About Us <ArrowRightIcon size={18} />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
