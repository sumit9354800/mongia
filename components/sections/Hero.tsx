import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { AwardIcon, CheckIcon, MonitorIcon, UsersIcon, WrenchIcon } from "@/components/icons";

/**
 * Hero — dark, with a preloaded photo. The H1 is never hidden,
 * delayed or animated. Decorations are pure CSS/SVG (aria-hidden).
 */
export function Hero() {
  const S = SITE_CONFIG;
  const studentsStat = S.stats[0];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="on-dark relative overflow-x-clip bg-dark pb-10 pt-[calc(var(--header-h)+1.25rem)] text-white md:pb-24 md:pt-[calc(var(--header-h)+4rem)]"
    >
      {/* Big partial gradient ring */}
      <svg
        className="pointer-events-none absolute -right-56 -top-32 h-[460px] w-[460px] opacity-70 md:-right-24 md:top-0 md:h-[720px] md:w-[720px] md:opacity-90"
        viewBox="0 0 200 200"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="hero-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E5352B" />
            <stop offset=".55" stopColor="#F7941D" />
            <stop offset="1" stopColor="#FFE600" />
          </linearGradient>
        </defs>
        <g className="spin-slow">
          <circle cx="100" cy="100" r="80" fill="none" stroke="url(#hero-ring)" strokeWidth="10" strokeLinecap="round" strokeDasharray="380 123" opacity=".35" />
        </g>
        <circle cx="100" cy="100" r="62" fill="none" stroke="url(#hero-ring)" strokeWidth="1.5" strokeDasharray="4 8" opacity=".35" />
      </svg>
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(229,53,43,.28),transparent_70%)]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-10 md:gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium md:px-4 md:py-2 md:text-sm">
            <span className="size-2 shrink-0 rounded-full bg-brand-yellow" aria-hidden="true" />
            Admissions Open – New Batch {S.admissionsMonth}
          </p>

          <h1 id="hero-title" className="h1 mt-5 text-white md:mt-6">
            Computer Seekho, <span className="text-gradient">Career</span> Banao
          </h1>

          <p className="mt-4 max-w-xl text-[17px] text-white/85 md:mt-5 md:text-xl">
            A practical computer institute in {S.address.locality} — from Basic Computer to Tally, Excel, Python and Web
            Design. Small batches, experienced trainers, affordable fees.
          </p>

          <div className="mt-7 grid gap-3 sm:flex md:mt-8">
            <Link href={enquireHref("demo")} className="btn btn-cta text-base">
              Book a Free Demo
            </Link>
            <Link href="/courses" className="btn btn-outline-light text-base">
              Explore Courses
            </Link>
          </div>

          <ul className="mt-7 grid grid-cols-3 gap-2 text-[13px] leading-tight text-white/85 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-3 sm:text-sm md:mt-8" aria-label="Highlights">
            {[
              { t: "Certified Trainers", I: AwardIcon },
              { t: "Practical Labs", I: WrenchIcon },
              { t: "Affordable Fees", I: CheckIcon },
            ].map(({ t, I }) => (
              <li key={t} className="flex flex-col items-center gap-1.5 rounded-xl bg-white/5 px-1 py-2.5 text-center sm:flex-row sm:bg-transparent sm:p-0 sm:text-left">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark">
                  <I size={15} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Hero photo with floating badges. The H1 stays the LCP element on phones;
            the photo is preloaded so it appears together with the text. */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[2/1] overflow-hidden rounded-[22px] border-2 border-white/15 shadow-[var(--shadow-m-dark)] md:aspect-[4/3] lg:aspect-[6/7]">
            <Image
              src={S.photos.hero.src}
              alt={S.photos.hero.alt}
              fill
              preload
              sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, (min-width: 448px) 448px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" aria-hidden="true" />
          </div>

          <div className="float-a absolute -left-2 -top-4 flex items-center gap-2 rounded-2xl bg-brand-yellow px-3.5 py-2 text-dark shadow-[var(--shadow-m)] sm:-left-6 sm:px-4 sm:py-2.5" aria-hidden="true">
            <UsersIcon size={20} />
            <span className="font-heading text-sm font-bold">
              {studentsStat ? `${studentsStat.value}${studentsStat.suffix}` : "500+"} Students
            </span>
          </div>
          <div className="float-b absolute -bottom-4 -right-1 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-dark shadow-[var(--shadow-m)] sm:-right-5 sm:px-4 sm:py-2.5" aria-hidden="true">
            <MonitorIcon size={20} className="text-cta-from" />
            {/* [Certified] — use only if true */}
            <span className="font-heading text-sm font-bold">Certificate on Completion</span>
          </div>
        </div>
      </div>
    </section>
  );
}
