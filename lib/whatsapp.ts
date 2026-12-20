import { SITE_CONFIG } from "@/content/site";

/** Builds a wa.me link with a URL-encoded message. */
export function whatsappLink(message: string, number: string = SITE_CONFIG.whatsapp): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE = "Namaste! I would like to know more about your courses.";
