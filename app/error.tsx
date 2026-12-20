"use client";

import { useEffect } from "react";
import Link from "next/link";

/** Route-level error boundary. Keeps header/footer, shows a friendly retry. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section aria-labelledby="err-title" className="bg-cream pb-20 pt-[calc(var(--header-h)+4rem)]">
      <div className="container-x max-w-xl text-center">
        <h1 id="err-title" className="h2">Kuch galat ho gaya — Dobara try karein</h1>
        <p className="mt-4 text-ink-muted">Page load karne mein dikkat aayi. Kripya dobara koshish karein.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => reset()} className="btn btn-cta">Dobara Try Karein</button>
          <Link href="/" className="btn btn-outline-dark">Home Page</Link>
        </div>
      </div>
    </section>
  );
}
