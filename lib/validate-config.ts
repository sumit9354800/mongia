/**
 * Build-time validation of content/site.ts (plain TypeScript, no zod).
 *
 * It runs when app/layout.tsx is evaluated during `next build` (all pages are
 * static, so this happens at BUILD time only). If something is wrong the build
 * stops with a clear message — a broken config can never reach visitors.
 */
import type { SiteConfig } from "@/content/site";

export function validateConfig(config: SiteConfig): void {
  const errors: string[] = [];
  const req = (value: unknown, field: string) => {
    if (typeof value !== "string" || value.trim() === "") errors.push(`"${field}" is required.`);
  };

  req(config.name, "name");
  req(config.shortName, "shortName");
  req(config.tagline, "tagline");
  req(config.siteUrl, "siteUrl");
  req(config.seoCity, "seoCity");
  req(config.description, "description");
  req(config.phoneDisplay, "phoneDisplay");
  req(config.phoneTel, "phoneTel");
  req(config.address.street, "address.street");
  req(config.address.city, "address.city");
  req(config.address.pincode, "address.pincode");
  req(config.timings, "timings");
  req(config.mapEmbedUrl, "mapEmbedUrl");
  req(config.mapLink, "mapLink");

  try {
    const u = new URL(config.siteUrl);
    if (u.protocol !== "https:") errors.push(`"siteUrl" must start with https://`);
    if (config.siteUrl.endsWith("/")) errors.push(`"siteUrl" must not end with "/".`);
  } catch {
    errors.push(`"siteUrl" is not a valid URL (got "${config.siteUrl}").`);
  }

  if (!/^91\d{10}$/.test(config.whatsapp)) {
    errors.push(
      `"whatsapp" must be 12 digits starting with 91, digits only (e.g. "919211115755"). Got "${config.whatsapp}".`,
    );
  }
  if (!/^\+?\d{10,13}$/.test(config.phoneTel)) {
    errors.push(`"phoneTel" must be digits with an optional leading + (e.g. "+919211115755").`);
  }
  if (!/^\d{6}$/.test(config.address.pincode)) errors.push(`"address.pincode" must be 6 digits.`);

  if (config.courses.length === 0) errors.push("At least one course is required.");
  const slugs = new Set<string>();
  config.courses.forEach((c, i) => {
    const at = `courses[${i}]`;
    req(c.slug, `${at}.slug`);
    req(c.name, `${at}.name`);
    req(c.duration, `${at}.duration`);
    req(c.fee, `${at}.fee`);
    req(c.short, `${at}.short`);
    req(c.long, `${at}.long`);
    req(c.image, `${at}.image`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug)) errors.push(`${at}.slug "${c.slug}" must be lowercase-with-hyphens.`);
    if (slugs.has(c.slug)) errors.push(`Duplicate course slug "${c.slug}".`);
    slugs.add(c.slug);
    if (c.batches.length === 0) errors.push(`${at}.batches needs at least one batch.`);
    if (c.syllabus.length === 0) errors.push(`${at}.syllabus needs at least one item.`);
  });

  const longs = new Set<string>();
  config.courses.forEach((c) => {
    if (longs.has(c.long)) errors.push(`Course "${c.slug}" has a duplicate long description (bad for SEO).`);
    longs.add(c.long);
  });

  (["hero", "about", "cta", "visit"] as const).forEach((k) => req(config.photos[k].src, `photos.${k}.src`));

  config.gallery.forEach((g, i) => {
    req(g.alt, `gallery[${i}].alt`);
    if (g.src && (!g.width || !g.height)) errors.push(`gallery[${i}] has src but no width/height.`);
  });

  if (errors.length > 0) {
    throw new Error(
      `\n\n✖ content/site.ts has ${errors.length} problem(s):\n  - ${errors.join("\n  - ")}\n\nFix them and run the build again.\n`,
    );
  }
}
