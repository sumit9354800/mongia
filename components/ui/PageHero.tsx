import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/JsonLd";
import { RingAccent } from "@/components/ui/SectionHeading";
import { breadcrumbSchema } from "@/lib/seo";

type Crumb = { name: string; path: string };

/** Top band of every inner page: breadcrumb, the page's only H1, short intro. */
export function PageHero({
  title,
  subtitle,
  crumbs,
  children,
}: {
  title: ReactNode;
  subtitle?: string;
  /** Trail after "Home"; the last item is the current page. */
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-x-clip bg-cream pb-8 pt-[calc(var(--header-h)+1rem)] md:pb-14 md:pt-[calc(var(--header-h)+2rem)]">
      <RingAccent size={220} className="pointer-events-none absolute -right-16 -top-6 opacity-20 md:right-10" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Home</Link>
            </li>
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1.5">
                  <span aria-hidden="true">›</span>
                  {last ? (
                    <span aria-current="page" className="font-medium text-dark">{c.name}</span>
                  ) : (
                    <Link href={c.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{c.name}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 id="page-title" className="h1 mt-2 max-w-3xl text-dark">{title}</h1>
        {subtitle ? <p className="mt-3 max-w-2xl text-lg text-ink-muted md:mt-4">{subtitle}</p> : null}
        {children}
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </section>
  );
}
