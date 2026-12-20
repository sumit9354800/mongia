/**
 * Brand logo as inline SVG: bold yellow "M" with a dark drop shadow, an orange
 * dot (the "i"), inside an open ring with a red → orange → yellow gradient.
 *
 * ── Want to use your real logo file instead? ──
 *   1. Put it in /public/logo.png (square, ≥ 256px).
 *   2. Replace this component's body with:
 *        import Image from "next/image";
 *        <Image src="/logo.png" alt="" width={size} height={size} />
 *      (keep width/height so there is no layout shift; alt="" because the
 *       institute name is always shown as text next to it.)
 */
import { useId } from "react";

export const LOGO_M_PATH =
  "M27 72 35 29h9.5L51 47l7.5-18H68l6 43H63.5l-2.7-23.5L53.5 64h-6l-6.2-15.5L37.5 72Z";

export function Logo({ size = 40, className }: { size?: number; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ring = `ring-${id}`;
  const dot = `dot-${id}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={ring} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E5352B" />
          <stop offset=".55" stopColor="#F7941D" />
          <stop offset="1" stopColor="#FFE600" />
        </linearGradient>
        <radialGradient id={dot} cx=".35" cy=".35" r=".7">
          <stop offset="0" stopColor="#FFE600" />
          <stop offset="1" stopColor="#F7941D" />
        </radialGradient>
      </defs>
      {/* Open ring: gap at the top-right where the "i" dot sits */}
      <circle
        cx="50"
        cy="50"
        r="41"
        fill="none"
        stroke={`url(#${ring})`}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="205 52.6"
        transform="rotate(-12 50 50)"
      />
      {/* M shadow, then M */}
      <path d={LOGO_M_PATH} transform="translate(3.5 3.5)" fill="#1B1B1F" />
      <path d={LOGO_M_PATH} fill="#FFE600" stroke="#1B1B1F" strokeWidth=".8" strokeLinejoin="round" />
      <circle cx="77" cy="24" r="6" fill={`url(#${dot})`} />
    </svg>
  );
}
