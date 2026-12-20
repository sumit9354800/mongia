import { useId } from "react";

/** Small open gradient ring — the recurring brand motif. Decorative. */
export function RingAccent({ size = 28, className = "" }: { size?: number; className?: string }) {
  const id = `ra-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={`ring-accent ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E5352B" />
          <stop offset=".55" stopColor="#F7941D" />
          <stop offset="1" stopColor="#FFE600" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="15" fill="none" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" strokeDasharray="72 22.25" transform="rotate(-20 20 20)" />
      <circle cx="31" cy="8" r="3.2" fill="#F7941D" />
    </svg>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  dark = false,
  center = true,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`reveal mb-8 max-w-2xl md:mb-12 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p className={`mb-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] ${dark ? "text-brand-yellow" : "text-cta-from"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className={`h2 inline-flex items-center gap-3 ${dark ? "text-white" : "text-dark"}`}>
        <RingAccent className="hidden sm:block" />
        <span>{title}</span>
      </h2>
      {subtitle ? <p className={`mt-3 text-base md:mt-4 md:text-lg ${dark ? "text-white/80" : "text-ink-muted"}`}>{subtitle}</p> : null}
    </div>
  );
}
