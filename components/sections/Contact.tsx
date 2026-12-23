import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";
import { ContactForm } from "@/components/ui/ContactForm";
import { MapFacade } from "@/components/ui/MapFacade";
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/whatsapp";

/**
 * Contact page body. Phone order: quick actions (call / WhatsApp / directions)
 * first — most visitors just want to call — then the form, then address + map.
 */
export function Contact() {
  const S = SITE_CONFIG;
  const fullAddress = `${S.address.street}, ${S.address.locality}, ${S.address.city}, ${S.address.state} ${S.address.pincode}`;
  const quick = "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dark bg-white px-2 py-2.5 text-center font-heading text-[13px] font-semibold text-dark";

  return (
    <section aria-label="Contact details and form" className="pb-12 pt-6 md:pb-20 md:pt-10">
      <div className="container-x">
        <ul className="mb-6 grid grid-cols-3 gap-2 lg:hidden">
          <li>
            <a href={`tel:${S.phoneTel}`} className={quick}>
              <PhoneIcon size={20} className="text-cta-from" /> Call Us
            </a>
          </li>
          <li>
            <a href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className={quick}>
              <WhatsAppIcon size={20} className="text-[#128C7E]" /> WhatsApp
            </a>
          </li>
          <li>
            <a href={S.mapLink} target="_blank" rel="noopener noreferrer" className={quick}>
              <MapPinIcon size={20} className="text-cta-from" /> Directions
            </a>
          </li>
        </ul>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <div className="card p-5 md:p-8">
            <h2 className="h3 mb-5">Free Demo / Enquiry Form</h2>
            <ContactForm courses={S.courses.map((c) => ({ value: c.slug, label: c.name }))} whatsapp={S.whatsapp} />
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] border border-dark/10">
              <Image
                src={S.photos.visit.src}
                alt={S.photos.visit.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3.5 py-1.5 font-heading text-sm font-semibold text-dark shadow">
                Visit us in {S.address.locality}
              </span>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark">
                  <MapPinIcon size={20} />
                </span>
                <div>
                  <h2 className="font-heading font-semibold">Address</h2>
                  <address className="not-italic text-ink-muted">{S.name}, {fullAddress}</address>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark">
                  <ClockIcon size={20} />
                </span>
                <div>
                  <h2 className="font-heading font-semibold">Timings</h2>
                  <p className="text-ink-muted">{S.timings}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-dark">
                  <PhoneIcon size={20} />
                </span>
                <div>
                  <h2 className="font-heading font-semibold">Phone</h2>
                  <a href={`tel:${S.phoneTel}`} className="inline-flex min-h-11 items-center text-lg font-semibold text-cta-from underline-offset-4 hover:underline">
                    {S.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>

            <div className="hidden gap-3 lg:flex">
              <a href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-[#075E54] text-white">
                <WhatsAppIcon size={20} /> WhatsApp Us
              </a>
              <a href={S.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark flex-1">
                Get Directions <ArrowRightIcon size={18} />
              </a>
            </div>

            <MapFacade embedUrl={S.mapEmbedUrl} title={`Google Map location of ${S.name}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
