import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { AwardIcon, CheckIcon, MonitorIcon, UsersIcon, WrenchIcon } from "@/components/icons";

/**
 * Hero — dark, image-free. The H1 is the LCP element: it is never hidden,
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

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium md:px-4 md:py-2 md:text-sm">
            <span className="size-2 shrink-0 rounded-full bg-brand-yellow" aria-hidden="true" />
            Admissions Open – New Batch {S.admissionsMonth}
          </p>

          <h1 id="hero-title" className="h1 mt-5 text-white md:mt-6">
            Computer Seekho, <span className="text-gradient">Career</span> Banao
          </h1>

          <p className="mt-4 max-w-xl text-[17px] text-white/85 md:mt-5 md:text-xl">
            {S.address.locality} ka practical computer institute — Basic Computer se Tally, Excel, Python aur Web
            Design tak. Chhote batches, experienced trainers, affordable fees.
          </p>

          <div className="mt-7 grid gap-3 sm:flex md:mt-8">
            <Link href={enquireHref("demo")} className="btn btn-cta text-base">
              Free Demo Book Karein
            </Link>
            <Link href="/courses" className="btn btn-outline-light text-base">
              Courses Dekhein
            </Link>
          </div>

          <ul className="mt-7 grid grid-cols-3 gap-2 text-[13px] leading-tight text-white/85 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-3 sm:text-sm md:mt-8" aria-label="Hamari khaasiyat">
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

        {/* Monitor card (pure CSS/SVG) */}
        <div className="relative mx-auto hidden w-full max-w-md md:block lg:max-w-none" aria-hidden="true">
          <div className="relative rounded-[20px] border border-white/10 bg-dark-2 p-4 shadow-[var(--shadow-m-dark)]">
            <div className="flex items-center gap-1.5 pb-3">
              <span className="size-3 rounded-full bg-brand-red" />
              <span className="size-3 rounded-full bg-brand-orange" />
              <span className="size-3 rounded-full bg-brand-yellow" />
              <span className="ml-3 text-xs text-white/50">mongia-lab.py</span>
            </div>
            <div className="space-y-2.5 rounded-xl bg-[#111114] p-4 font-mono text-[13px] leading-relaxed sm:text-sm">
              <p><span className="text-brand-orange">def</span> <span className="text-brand-yellow">career</span>(skill):</p>
              <p className="pl-5"><span className="text-brand-orange">if</span> skill == <span className="text-[#9be9a8]">&quot;practical&quot;</span>:</p>
              <p className="pl-10"><span className="text-brand-orange">return</span> <span className="text-[#9be9a8]">&quot;Job Ready ✓&quot;</span></p>
              <p className="pt-2 text-white/45"># Tally · Excel · Python · Web</p>
              <p className="flex items-center gap-1 text-white/85">
                &gt;&gt;&gt; career(<span className="text-[#9be9a8]">&quot;practical&quot;</span>)
                <span className="caret inline-block h-4 w-2 bg-brand-yellow" />
              </p>
              <div className="grid grid-cols-3 gap-2 pt-3">
                <span className="h-2 rounded-full bg-brand-red/80" />
                <span className="h-2 rounded-full bg-brand-orange/80" />
                <span className="h-2 rounded-full bg-brand-yellow/80" />
              </div>
            </div>
            <div className="mx-auto mt-4 h-3 w-24 rounded-b-xl bg-white/10" />
          </div>

          <div className="float-a absolute -left-3 -top-5 flex items-center gap-2 rounded-2xl bg-brand-yellow px-4 py-2.5 text-dark shadow-[var(--shadow-m)] sm:-left-6">
            <UsersIcon size={20} />
            <span className="font-heading text-sm font-bold">
              {studentsStat ? `${studentsStat.value}${studentsStat.suffix}` : "500+"} Students
            </span>
          </div>
          <div className="float-b absolute -bottom-5 -right-2 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-dark shadow-[var(--shadow-m)] sm:-right-5">
            <MonitorIcon size={20} className="text-cta-from" />
            {/* [Certified] — use only if true */}
            <span className="font-heading text-sm font-bold">Certificate on Completion</span>
          </div>
        </div>
      </div>
    </section>
  );
}
