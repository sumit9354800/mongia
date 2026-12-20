import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";

export function Fees() {
  const courses = SITE_CONFIG.courses;
  return (
    <section aria-label="Fees table" className="pb-12 pt-6 md:pb-20 md:pt-10">
      <div className="container-x">

        {/* md+: table */}
        <div className="reveal hidden overflow-hidden rounded-[20px] border-2 border-dark bg-white shadow-[var(--shadow-m)] md:block">
          <table className="w-full text-left">
            <caption className="sr-only">Courses ki fees, duration aur batches</caption>
            <thead className="bg-dark font-heading text-sm text-white">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Course</th>
                <th scope="col" className="px-5 py-4 font-semibold">Duration</th>
                <th scope="col" className="px-5 py-4 font-semibold">Fee</th>
                <th scope="col" className="px-5 py-4 font-semibold">Batches</th>
                <th scope="col" className="px-5 py-4 font-semibold"><span className="sr-only">Enquire</span></th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.slug} className="border-t border-dark/10">
                  <th scope="row" className="px-5 py-4 font-heading font-semibold">
                    <Link href={`/courses/${c.slug}`} className="hover:underline">{c.name}</Link>
                  </th>
                  <td className="px-5 py-4 text-ink-muted">{c.duration}</td>
                  <td className="px-5 py-4">
                    <span className="font-semibold">{c.fee}</span>
                    <span className="block text-sm text-ink-muted">{c.feeNote}</span>
                  </td>
                  <td className="px-5 py-4 text-ink-muted">{c.batches.join(", ")}</td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={enquireHref(c.slug)}
                      className="inline-flex min-h-11 items-center rounded-full px-3 font-heading text-sm font-semibold text-cta-from"
                    >
                      Enquire<span className="sr-only"> about {c.name}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* mobile: stacked cards */}
        <ul className="grid gap-3 md:hidden">
          {courses.map((c) => (
            <li key={c.slug} className="reveal flex items-center justify-between gap-3 rounded-[16px] border-2 border-dark bg-white p-4 shadow-[4px_4px_0_#1B1B1F]">
              <div className="min-w-0">
              <h2 className="font-heading text-base font-semibold leading-snug">
                <Link href={`/courses/${c.slug}`}>{c.name}</Link>
              </h2>
              <p className="mt-1 text-[15px]">
                <strong>{c.fee}</strong> · {c.duration}
              </p>
              <p className="text-sm text-ink-muted">{c.batches.join(" · ")}</p>
              </div>
              <Link
                href={enquireHref(c.slug)}
                className="btn btn-cta shrink-0 !min-h-11 !px-4 text-sm"
              >
                Enquire<span className="sr-only"> about {c.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 rounded-2xl bg-cream p-4 text-center font-medium text-dark">
          Installment option available. Latest offers ke liye{" "}
          <a href={`tel:${SITE_CONFIG.phoneTel}`} className="font-semibold text-cta-from underline underline-offset-4">
            call karein
          </a>
          .
        </p>
      </div>
    </section>
  );
}
