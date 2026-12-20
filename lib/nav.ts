/** All site pages, in menu order. Used by the header, mobile menu and footer. */
export const PAGES = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
  { href: "/fees", label: "Fees" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

/** Is `href` the current page (or a parent of it, e.g. /courses for /courses/tally)? */
export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Link to the contact page with the course pre-selected in the form. */
export const enquireHref = (slug: string) => `/contact?course=${encodeURIComponent(slug)}`;
