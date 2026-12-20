/**
 * JSON-LD builders. Rendered by <JsonLd /> as <script type="application/ld+json">.
 * NOTE: No AggregateRating / Review schema — never mark up placeholder reviews.
 */
import type { Metadata } from "next";
import { SITE_CONFIG, type Course } from "@/content/site";

const S = SITE_CONFIG;
const ORG_ID = `${S.siteUrl}/#organization`;

export function absoluteUrl(path = "/"): string {
  return `${S.siteUrl}${path === "/" ? "/" : path}`;
}

/** Social links that are real URLs (placeholders in [brackets] are skipped). */
export function realSocialLinks(): string[] {
  return S.social.map((s) => s.href).filter((h) => !h.includes("["));
}

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": ORG_ID,
        name: S.name,
        alternateName: S.shortName,
        slogan: S.tagline,
        description: S.description,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/icon.svg"),
        image: absoluteUrl("/opengraph-image"),
        telephone: S.phoneTel,
        ...(S.email.includes("[") ? {} : { email: S.email }),
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: S.address.street,
          addressLocality: `${S.address.locality}, ${S.address.city}`,
          addressRegion: S.address.state,
          postalCode: S.address.pincode,
          addressCountry: S.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: S.geo.lat, longitude: S.geo.lng },
        hasMap: S.mapLink,
        openingHoursSpecification: S.openingHours.map((o) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: o.days,
          opens: o.opens,
          closes: o.closes,
        })),
        sameAs: realSocialLinks(),
        areaServed: [
          { "@type": "Place", name: "Janakpuri" },
          { "@type": "City", name: "New Delhi" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${S.siteUrl}/#website`,
        url: absoluteUrl("/"),
        name: S.name,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: S.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function courseSchema(course: Course) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.name,
        description: course.short,
        url: absoluteUrl(`/courses/${course.slug}`),
        inLanguage: "hi-Latn",
        provider: { "@type": "EducationalOrganization", "@id": ORG_ID, name: S.name, sameAs: absoluteUrl("/") },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Onsite",
          location: `${S.address.street}, ${S.address.locality}, ${S.address.city} ${S.address.pincode}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Courses", item: absoluteUrl("/courses") },
          { "@type": "ListItem", position: 3, name: course.name, item: absoluteUrl(`/courses/${course.slug}`) },
        ],
      },
    ],
  };
}

/** Safe JSON for inline <script>: escapes "<" so "</script>" can never break out. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Per-page metadata: unique title + description, canonical and Open Graph. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", url: path, siteName: S.name, title: `${title} | ${S.name}`, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** BreadcrumbList for an inner page: Home › … › current. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
