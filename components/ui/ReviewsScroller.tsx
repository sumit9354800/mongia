"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { prefersReducedMotion } from "@/lib/motion";

/** Adds prev/next buttons (desktop) to the server-rendered scroll-snap list. */
export function ReviewsScroller({ targetId }: { targetId: string }) {
  const scroll = (dir: 1 | -1) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const amount = el.clientWidth * 0.9 * dir;
    try {
      el.scrollBy({ left: amount, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } catch {
      el.scrollLeft += amount;
    }
  };
  const cls =
    "flex size-12 items-center justify-center rounded-full border-2 border-dark bg-white text-dark shadow-[3px_3px_0_#1B1B1F]";
  return (
    <div className="mt-4 hidden justify-center gap-3 md:flex">
      <button type="button" className={cls} onClick={() => scroll(-1)} aria-label="Previous reviews" aria-controls={targetId}>
        <ChevronLeftIcon />
      </button>
      <button type="button" className={cls} onClick={() => scroll(1)} aria-label="Next reviews" aria-controls={targetId}>
        <ChevronRightIcon />
      </button>
    </div>
  );
}
