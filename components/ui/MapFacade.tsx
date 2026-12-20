"use client";

import { useState } from "react";
import { MapPinIcon } from "@/components/icons";

/**
 * Map facade: a lightweight placeholder button. The Google Maps iframe (heavy,
 * third-party) is created ONLY after the visitor taps — never on page load.
 */
export function MapFacade({ embedUrl, title }: { embedUrl: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border-2 border-dark shadow-[4px_4px_0_#1B1B1F] sm:aspect-[16/10] md:shadow-[var(--shadow-m)]">
      {loaded ? (
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="map-pattern absolute inset-0 flex flex-col items-center justify-center gap-3 text-dark"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-cta text-white shadow-[var(--shadow-m)]">
            <MapPinIcon size={28} />
          </span>
          <span className="rounded-full bg-white px-4 py-2 font-heading text-sm font-semibold shadow">
            Map dekhne ke liye tap karein
          </span>
        </button>
      )}
    </div>
  );
}
