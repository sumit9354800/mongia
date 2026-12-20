/** Logo variant for next/og (Satori): fixed gradient ids, no hooks. */
import { LOGO_M_PATH } from "@/components/ui/Logo";

export function LogoOg({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <linearGradient id="og-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E5352B" />
          <stop offset=".55" stopColor="#F7941D" />
          <stop offset="1" stopColor="#FFE600" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="41" fill="none" stroke="url(#og-ring)" strokeWidth="7" strokeLinecap="round" strokeDasharray="205 52.6" transform="rotate(-12 50 50)" />
      <path d={LOGO_M_PATH} transform="translate(3.5 3.5)" fill="#000000" />
      <path d={LOGO_M_PATH} fill="#FFE600" />
      <circle cx="77" cy="24" r="6" fill="#F7941D" />
    </svg>
  );
}
