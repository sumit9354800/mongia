"use client";

import { useEffect, useState } from "react";
import { CATEGORY_TABS } from "@/content/site";

/**
 * Filter tabs only. Course cards are server-rendered; this toggles their
 * visibility through data attributes (no re-render of card content).
 * "Basic" also shows typing courses.
 */
export function CourseFilter({ gridId, emptyId }: { gridId: string; emptyId: string }) {
  const [active, setActive] = useState<string>("all");

  // Start on the category from /courses?category=<id> (links from the home page).
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const c = new URLSearchParams(window.location.search).get("category");
        if (c && CATEGORY_TABS.some((t) => t.id === c)) setActive(c);
      } catch {
        /* ignore */
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const grid = document.getElementById(gridId);
    const empty = document.getElementById(emptyId);
    if (!grid) return;
    let visible = 0;
    grid.querySelectorAll<HTMLElement>("[data-course-card]").forEach((card) => {
      const cat = card.dataset.category ?? "";
      const show = active === "all" || cat === active;
      card.dataset.hidden = String(!show);
      if (show) visible++;
    });
    if (empty) empty.hidden = visible > 0;
  }, [active, gridId, emptyId]);

  return (
    <div
      role="group"
      aria-label="Filter courses"
      className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:mb-8 md:flex-wrap md:justify-center md:px-0"
    >
      {CATEGORY_TABS.map((t) => {
        const on = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={on}
            aria-controls={gridId}
            onClick={() => setActive(t.id)}
            className="tab-btn min-h-11 shrink-0 whitespace-nowrap rounded-xl border border-dark/12 bg-white px-4 font-heading text-sm font-semibold text-dark shadow-sm md:px-5"
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
