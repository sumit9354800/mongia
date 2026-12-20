import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page nahi mila", robots: { index: false } };

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-cream pb-20 pt-[calc(var(--header-h)+4rem)]">
      <div className="container-x max-w-2xl text-center">
        <p className="font-heading text-7xl font-bold text-cta-from">404</p>
        <h1 id="nf-title" className="h2 mt-4">Oops! Yeh page nahi mila</h1>
        <p className="mt-4 text-lg text-ink-muted">
          Ho sakta hai link galat ho ya page hata diya gaya ho. Neeche se aage badhiye.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-cta">Home Page par Jaayein</Link>
          <Link href="/courses" className="btn btn-outline-dark">Sabhi Courses Dekhein</Link>
        </div>
      </div>
    </section>
  );
}
