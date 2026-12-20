"use client";

import { useEffect, useState } from "react";

/**
 * A template re-mounts on every navigation. We use that for a soft fade-in of
 * the new page. The very first page load is NOT animated, so the hero text
 * (LCP element) paints immediately.
 */
const nav = { hydrated: false };

export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => nav.hydrated);
  useEffect(() => {
    nav.hydrated = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
