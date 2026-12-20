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

  useEffect(() => {
    const grid = document.getElementById(gridId);
    const empty = document.getElementById(emptyId);
    if (!grid) return;
    let visible = 0;
    grid.querySelectorAll<HTMLElement>("[data-course-card]").forEach((card) => {
      const cat = card.dataset.category ?? "";
      const show = active === "all" || cat === active || (active === "basic" && cat === "typing");
      card.dataset.hidden = String(!show);
      if (show) visible++;
    });
    if (empty) empty.hidden = visible > 0;
  }, [active, gridId, emptyId]);

  return (
    <div
      role="group"
      aria-label="Courses filter karein"
      className="mb-6 flex flex-wrap gap-2 md:mb-8 md:justify-center"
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
            className={`min-h-11 shrink-0 rounded-full border-2 border-dark px-4 font-heading text-sm font-semibold md:px-5 ${
              on ? "bg-dark text-white" : "bg-white text-dark"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
