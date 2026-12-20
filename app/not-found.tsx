import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-cream pb-20 pt-[calc(var(--header-h)+4rem)]">
      <div className="container-x max-w-2xl text-center">
        <p className="font-heading text-7xl font-bold text-cta-from">404</p>
        <h1 id="nf-title" className="h2 mt-4">Oops! This page could not be found</h1>
        <p className="mt-4 text-lg text-ink-muted">
          The link may be wrong or the page may have been removed. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-cta">Go to Home Page</Link>
          <Link href="/courses" className="btn btn-outline-dark">View All Courses</Link>
        </div>
      </div>
    </section>
  );
}
