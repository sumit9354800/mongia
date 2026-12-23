import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { PAGES, enquireHref } from "@/lib/nav";
import { Logo } from "@/components/ui/Logo";
import { PhoneIcon } from "@/components/icons";
import { HeaderScroll } from "@/components/ui/HeaderScroll";
import { MobileMenu } from "@/components/ui/MobileMenu";

const DESKTOP_NAV = PAGES.filter((p) => p.href !== "/faq");

export function Header() {
  const S = SITE_CONFIG;
  return (
    <header id="site-header" className="site-header fixed inset-x-0 top-0 z-50" data-scrolled="false">
      {/* Announcement bar — slides away on scroll */}
      <div className="flex h-[var(--bar-h)] items-center justify-center bg-brand-yellow px-3 text-dark">
        <p className="truncate text-center text-[13px] font-medium md:text-sm">
          <span className="hidden sm:inline">🎓 </span>
          <span className="sm:hidden">New batch: {S.admissionsMonth}</span>
          <span className="hidden sm:inline">{S.announcement.text}</span>
          <span aria-hidden="true"> · </span>
          <Link href={enquireHref("demo")} className="font-heading font-semibold underline underline-offset-2">
            {S.announcement.linkLabel} →
          </Link>
        </p>
      </div>
      <div className="container-x flex h-[var(--nav-h)] items-center justify-between gap-2">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2 rounded-full">
          <Logo size={38} className="shrink-0" />
          <span className="truncate whitespace-nowrap font-heading text-[15px] font-bold leading-tight md:hidden">
            {S.shortName}
          </span>
          <span className="hidden whitespace-nowrap font-heading text-lg font-bold leading-tight lg:inline">{S.name}</span>
        </Link>

        {/* Desktop navigation — real pages */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center">
            {DESKTOP_NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  data-nav-link={n.href}
                  className="nav-link flex min-h-11 items-center px-2.5 text-[15px] font-medium lg:px-3"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={enquireHref("demo")}
            className="btn btn-cta hidden !min-h-11 whitespace-nowrap !px-5 text-sm md:inline-flex"
          >
            Free Demo Class
          </Link>
          <a
            href={`tel:${S.phoneTel}`}
            aria-label={`Call us: ${S.phoneDisplay}`}
            className="flex size-11 items-center justify-center rounded-full bg-cta text-white md:hidden"
          >
            <PhoneIcon size={20} />
          </a>
          <MobileMenu />
        </div>
      </div>
      <HeaderScroll />
    </header>
  );
}
