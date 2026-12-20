import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { PAGES } from "@/lib/nav";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, ClockIcon, YouTubeIcon } from "@/components/icons";

const SOCIAL_ICONS = { Facebook: FacebookIcon, Instagram: InstagramIcon, YouTube: YouTubeIcon } as const;

/** Footer: every link is a real page — tapping opens that page directly at the top. */
export function Footer() {
  const S = SITE_CONFIG;
  // Server component in a static page → evaluated at BUILD time (no hydration mismatch).
  const year = new Date().getFullYear();
  const linkCls = "inline-flex min-h-10 items-center py-0.5 text-[15px] text-white/80 hover:text-white";

  return (
    <footer className="on-dark relative bg-dark text-white">
      <div className="bg-brand h-1" aria-hidden="true" />
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:py-14 lg:grid-cols-[1.4fr_0.8fr_1.3fr_1.3fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 rounded-full">
            <Logo size={48} />
            <span className="font-heading text-lg font-bold leading-tight">{S.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-[15px] text-white/75">
            {S.tagline}. {S.address.locality}, {S.address.city} mein practical computer training.
          </p>
          <ul className="mt-4 flex gap-2" aria-label="Social media">
            {S.social.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${S.name} on ${s.label}`}
                    className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white/85 hover:border-brand-yellow hover:text-brand-yellow"
                  >
                    <Icon size={20} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-labelledby="footer-quick">
          <h2 id="footer-quick" className="font-heading text-base font-semibold text-brand-yellow">Quick Links</h2>
          <ul className="mt-2">
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={linkCls}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-courses">
          <h2 id="footer-courses" className="font-heading text-base font-semibold text-brand-yellow">Courses</h2>
          <ul className="mt-2">
            {S.courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className={`${linkCls} leading-snug`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-heading text-base font-semibold text-brand-yellow">Contact</h2>
          <ul className="mt-3 space-y-3 text-[15px] text-white/80">
            <li className="flex gap-3">
              <MapPinIcon size={20} className="mt-0.5 shrink-0 text-brand-orange" />
              <address className="not-italic">
                {S.address.street}, {S.address.locality}, {S.address.city} {S.address.pincode}
              </address>
            </li>
            <li className="flex gap-3">
              <PhoneIcon size={20} className="mt-0.5 shrink-0 text-brand-orange" />
              <a href={`tel:${S.phoneTel}`} className="hover:text-white">{S.phoneDisplay}</a>
            </li>
            <li className="flex gap-3">
              <MailIcon size={20} className="mt-0.5 shrink-0 text-brand-orange" />
              <a href={`mailto:${S.email}`} className="break-all hover:text-white">{S.email}</a>
            </li>
            <li className="flex gap-3">
              <ClockIcon size={20} className="mt-0.5 shrink-0 text-brand-orange" />
              <span>{S.timings}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-end border-t border-white/10">
        <p className="container-x py-5 text-center text-sm text-white/70">
          © {year} {S.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
