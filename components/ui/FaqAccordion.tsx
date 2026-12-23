"use client";

import { useEffect, useState } from "react";
import type { Faq } from "@/content/site";
import { ChevronDownIcon } from "@/components/icons";

/**
 * One-open-at-a-time accordion. Every answer is in the server HTML
 * (without JS all answers are shown). Height animates via grid-template-rows.
 */
export function FaqAccordion({ faqs, level = 3 }: { faqs: Faq[]; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  const [open, setOpen] = useState<number | null>(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(t);
  }, []);

  return (
    <ul className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btnId = `faq-btn-${i}`;
        const panelId = `faq-panel-${i}`;
        return (
          <li key={f.q} className="reveal overflow-hidden rounded-[16px] border border-dark/10 bg-white">
            <H className="font-heading text-[15px] font-semibold leading-snug md:text-lg">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3.5 text-left md:px-5 md:py-4"
              >
                <span>{f.q}</span>
                <ChevronDownIcon size={22} className="faq-chevron shrink-0 text-cta-from" />
              </button>
            </H>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              data-open={isOpen}
              inert={ready && !isOpen ? true : undefined}
              className="faq-panel"
            >
              <div>
                <p className="px-4 pb-4 text-[15px] text-ink-muted md:px-5 md:pb-5 md:text-base">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
