"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** One shared IntersectionObserver that adds `.is-visible` to every `.reveal` element. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));
    const showAll = () => els.forEach((el) => el.classList.add("is-visible"));
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }
    let io: IntersectionObserver | null = null;
    try {
      io = new IntersectionObserver(
        (entries, obs) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              obs.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );
      els.forEach((el) => io?.observe(el));
    } catch {
      showAll();
    }
    return () => io?.disconnect();
  }, [pathname]);

  return null;
}
