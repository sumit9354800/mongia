"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * Accessible tab buttons for server-rendered panels. Every panel is in the
 * HTML (no-JS users and Google see all of them); this only toggles which one
 * is shown via data-active. Arrow keys move between tabs.
 */
export function TabSwitcher({ group, tabs, label }: { group: string; tabs: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>(`[data-tabpanel][data-group="${group}"]`).forEach((p) => {
      p.dataset.active = String(p.dataset.tabpanel === active);
    });
  }, [active, group]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    const t = tabs[next];
    if (!t) return;
    setActive(t.id);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:mb-8 md:flex-wrap md:justify-center md:px-0">
      {tabs.map((t, i) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${group}-${t.id}`}
            aria-selected={on}
            aria-controls={`panel-${group}-${t.id}`}
            tabIndex={on ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className="tab-btn min-h-11 shrink-0 whitespace-nowrap rounded-xl border border-dark/12 bg-white px-4 font-heading text-sm font-semibold text-dark shadow-sm md:px-5"
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
