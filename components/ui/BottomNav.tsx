"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookIcon, HomeIcon, MessageIcon, WhatsAppIcon } from "@/components/icons";
import { isActive } from "@/lib/nav";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/whatsapp";

function FeeIcon({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3M9 13c6.67 0 6.67-10 0-10" />
    </svg>
  );
}

const TABS = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/courses", label: "Courses", Icon: BookIcon },
  { href: "/fees", label: "Fees", Icon: FeeIcon },
  { href: "/contact", label: "Contact", Icon: MessageIcon },
] as const;

/**
 * Floating pill bottom nav for phones (md:hidden). Real page links (work
 * without JS); the active tab follows the current page. The last tab opens
 * WhatsApp, which replaces the floating WhatsApp bubble on phones so nothing
 * covers the page content. Hidden by CSS while a form field is focused.
 */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Mobile navigation"
      className="bnav on-dark fixed left-1/2 z-50 flex w-[calc(100%-32px)] max-w-[420px] items-center justify-between gap-1 rounded-full border border-white/10 bg-[rgba(27,27,31,.94)] p-2 shadow-[0_12px_32px_rgba(0,0,0,.35)] backdrop-blur-[12px] bottom-[calc(12px+env(safe-area-inset-bottom))] md:hidden"
    >
      {TABS.map(({ href, label, Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link key={href} href={href} aria-label={label} aria-current={active ? "page" : undefined} className="bnav-item">
            <Icon size={22} className="bnav-icon shrink-0" />
            <span className="bnav-label-wrap" aria-hidden="true">
              <span className="bnav-label">{label}</span>
            </span>
          </Link>
        );
      })}
      <a
        href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp par chat karein"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#128C7E] text-white"
      >
        <WhatsAppIcon size={22} />
      </a>
    </nav>
  );
}
