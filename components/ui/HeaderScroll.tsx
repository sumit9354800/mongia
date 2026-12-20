"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isActive } from "@/lib/nav";

/**
 * Sticky-header state + active desktop link. Renders nothing; it only flips
 * data-attributes on the server-rendered header (passive listener + rAF).
 */
export function HeaderScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      header.dataset.scrolled = String(window.scrollY > 20);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    header.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((l) => {
      if (isActive(pathname, l.dataset.navLink ?? "")) l.setAttribute("aria-current", "page");
      else l.removeAttribute("aria-current");
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
