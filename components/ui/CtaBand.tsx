import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { enquireHref } from "@/lib/nav";
import { PhoneIcon } from "@/components/icons";

/** Closing call-to-action used at the bottom of most pages. */
export function CtaBand({ title = "Free Demo Class se shuruaat karein", course = "demo" }: { title?: string; course?: string }) {
  return (
    <section aria-labelledby="cta-title" className="section">
      <div className="container-x">
        <div className="on-dark relative overflow-hidden rounded-[24px] bg-dark px-6 py-10 text-center text-white md:px-12 md:py-14">
          <div className="bg-brand absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
          <h2 id="cta-title" className="h2 text-white">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Koi fees nahi, koi pressure nahi. Lab dekhiye, trainer se miliye, phir decide kijiye.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={enquireHref(course)} className="btn btn-cta">Free Demo Book Karein</Link>
            <a href={`tel:${SITE_CONFIG.phoneTel}`} className="btn btn-outline-light">
              <PhoneIcon size={18} /> {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
