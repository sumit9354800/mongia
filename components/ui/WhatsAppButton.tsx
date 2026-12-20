import { WhatsAppIcon } from "@/components/icons";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/whatsapp";

/** Floating WhatsApp button (tablet/desktop) — a plain server-rendered link, zero JS.
 *  On phones WhatsApp lives in the bottom nav instead, so it never covers content. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp par chat karein"
      className="wa-pulse on-dark fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,.25)] md:flex"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
