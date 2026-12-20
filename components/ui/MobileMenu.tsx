"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGES, enquireHref, isActive } from "@/lib/nav";
import { ArrowRightIcon, XIcon } from "@/components/icons";

/** Phone menu: a native <dialog> side sheet (focus trap + Esc built in). */
export function MobileMenu() {
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);

  const close = () => {
    const d = ref.current;
    if (d?.open) d.close();
  };
  const open = () => {
    const d = ref.current;
    if (!d || typeof d.showModal !== "function") return;
    try {
      d.showModal();
      document.documentElement.classList.add("scroll-lock");
    } catch {
      /* ignore */
    }
  };

  // Close whenever the page changes, and clean up scroll lock.
  useEffect(() => {
    const d = ref.current;
    if (d?.open) d.close();
  }, [pathname]);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => document.documentElement.classList.remove("scroll-lock");
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close(); // backdrop tap
    };
    d.addEventListener("close", onClose);
    d.addEventListener("click", onClick);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("click", onClick);
      document.documentElement.classList.remove("scroll-lock");
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Menu kholein"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        className="flex size-11 items-center justify-center rounded-full border-2 border-current md:hidden"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      </button>
      <dialog id="mobile-menu" ref={ref} className="menu-sheet on-dark" aria-label="Site menu">
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="font-heading text-lg font-bold">Menu</span>
            <button
              type="button"
              onClick={close}
              aria-label="Menu band karein"
              className="flex size-11 items-center justify-center rounded-full bg-white/10"
            >
              <XIcon />
            </button>
          </div>
          <nav aria-label="Mobile menu" className="mt-4">
            <ul>
              {PAGES.map((p) => {
                const active = isActive(pathname, p.href);
                return (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-3 font-heading text-lg font-semibold ${
                        active ? "bg-white/10 text-brand-yellow" : "text-white"
                      }`}
                    >
                      {p.label}
                      <ArrowRightIcon size={18} className="opacity-60" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href={enquireHref("demo")} onClick={close} className="btn btn-cta mt-auto w-full">
            Free Demo Book Karein
          </Link>
        </div>
      </dialog>
    </>
  );
}
