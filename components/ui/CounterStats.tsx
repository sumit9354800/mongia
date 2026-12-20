"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/content/site";

/**
 * Server HTML already contains the FINAL numbers (SEO / no-JS).
 * After mount, if the strip is still below the fold, numbers reset to 0 and
 * count up once when visible. Reduced motion → no animation.
 */
export function CounterStats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<number[]>(() => stats.map((s) => s.value));

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      /* ignore */
    }
    if (reduce) return;
    // Already on screen? Don't flash to 0.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let frame = 0;
    let reset = 0;
    let io: IntersectionObserver | null = null;

    const run = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setValues(stats.map((s) => Math.round(s.value * eased)));
        if (p < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    try {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            run();
          }
        },
        { threshold: 0.4 },
      );
      io.observe(el);
      reset = window.requestAnimationFrame(() => setValues(stats.map(() => 0)));
    } catch {
      io = null; // keep the final numbers that are already rendered
    }

    return () => {
      window.cancelAnimationFrame(reset);
      window.cancelAnimationFrame(frame);
      io?.disconnect();
    };
  }, [stats]);

  return (
    <dl ref={ref} className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {stats.map((s, i) => (
        <div key={s.label} className="flex flex-col-reverse rounded-[18px] border-2 border-dark bg-white px-3 py-4 text-center shadow-[4px_4px_0_#1B1B1F] md:px-4 md:py-5 md:shadow-[var(--shadow-m)]">
          <dt className="mt-1 text-sm font-medium text-ink-muted md:text-base">{s.label}</dt>
          <dd
            className="font-heading text-3xl font-bold tabular-nums text-dark md:text-4xl"
            style={{ minWidth: `${String(s.value).length + s.suffix.length}ch` }}
          >
            {values[i] ?? s.value}
            <span className="text-cta-from">{s.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
