# Mongia Computer Institute — Website

Next.js 16 (App Router) + TypeScript (strict) + Tailwind CSS v4. Every route is fully static.
**All editable content lives in `content/site.ts`.**

## Language

All copy is in English. Hinglish is kept only in the brand tagline ("Computer Seekho, Career Banao") and the "Namaste!" greeting in WhatsApp messages. Edit any text in `content/site.ts` or in the page/section components.

## Design

The layout follows a modern ed-tech style: gradient hero with a photo collage, a tabbed
"most popular course" card, a career-domains band, an impact-numbers bento grid, trainers,
founder's message and photo testimonials. Course pages have a dark hero, highlight cards,
a curriculum accordion, tools, a certificate preview, trainers, reviews and FAQs.
All of it uses the brand colours from the logo.

New content in `content/site.ts`: `announcement` (top bar), `categories`, `trainers`,
`founder`, and per course `tools`, `highlights` and `bestseller`. Trainer and founder entries
are placeholders — replace them with your real team (photos only with permission).

## Photos

The site uses photos in the hero, course cards, course pages, About section, home gallery strip,
gallery page, reviews (student photos), contact page and the call-to-action band.

Right now they are **free Unsplash stock photos, for testing only**. All of them are set in
`content/site.ts`: `photos` (hero, about, cta, visit), each course's `image`, each testimonial's
`photo` and the `gallery` list. To use your own photos:

1. Put compressed JPG/WebP files (under 200 KB) in `public/photos/`.
2. Replace the value with the local path, e.g. `image: "/photos/tally.jpg"`.
3. For gallery photos also set the real `width` and `height`.

Check that every test photo still loads with `npm run check-images`.

## Pages

| URL | Content |
|---|---|
| `/` | Home: hero, stats, 6 popular courses, why us, admission steps, reviews, 4 FAQs, CTA |
| `/courses` | All courses with filter tabs |
| `/courses/[slug]` | One SEO page per course (8 pages) |
| `/about` | About, stats, why us, process, reviews |
| `/fees` | Fees & batches (table on desktop, compact cards on phone) |
| `/gallery` | Photo gallery with lightbox |
| `/faq` | All FAQs + FAQPage schema |
| `/contact` | Quick actions (call / WhatsApp / directions), enquiry form, address, map |

**Navigation:** every link (header, phone menu, bottom nav, footer) opens a real page.
Pages are prefetched, so they open instantly at the top, with a short fade. There is no
smooth-scroll animation. "Enquire" buttons open `/contact?course=<slug>` with that course
already selected in the form.

**Phone UX:**
- Header: logo, call button and a menu (side sheet with all pages).
- Bottom nav: Home, Courses, Fees, Contact, and WhatsApp (green). The floating WhatsApp bubble is shown only on tablet/desktop, so it never covers buttons on a phone.
- The bottom nav hides automatically while the keyboard is open.
- Compact course and fee cards, a shorter hero, and a two-column footer.

## File tree

```
app/
  layout.tsx              fonts, metadata, skip link, Header, BottomNav, WhatsApp, Footer, JSON-LD
  template.tsx            fade-in on page navigation (not on first load)
  page.tsx                home
  courses/page.tsx        all courses
  courses/[slug]/page.tsx one page per course
  about/ fees/ gallery/ faq/ contact/  page.tsx each
  sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx  apple-icon.tsx  icon.svg
  error.tsx  global-error.tsx  not-found.tsx  globals.css
components/
  sections/   Header, Hero, Stats, Courses, WhyUs, Fees, Process, Gallery, Reviews, Faq, Contact, Footer
  ui/         Logo, LogoOg, SectionHeading, PageHero, CtaBand, JsonLd, WhatsAppButton (server)
              BottomNav, MobileMenu, HeaderScroll, CourseFilter, FaqAccordion, GalleryLightbox,
              ReviewsScroller, CounterStats, ContactForm, RevealObserver, MapFacade (client islands)
  icons/index.tsx
content/site.ts           SITE_CONFIG — single source of truth
lib/  nav.ts (page list) · seo.ts · whatsapp.ts · validate-config.ts · motion.ts · placeholders.ts
public/  icon.svg · brand/logo-original.jpg
```

## 1. Setup

Requires Node.js 20.9+ (22 LTS recommended).

```bash
npm install
npm run dev            # http://localhost:3000
npm run lint           # ESLint, zero warnings allowed
npm run build && npm start
```

Starting from scratch instead? Run
`npx create-next-app@latest mongia --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --turbopack`
then replace `app/`, add `components/`, `content/`, `lib/`, `public/` and overwrite the config files with the ones here.

> `next build` downloads Poppins and Inter from Google once at build time and self-hosts them. Vercel and normal internet connections handle this automatically.

## 2. Deploy to Vercel

1. Push this folder to a GitHub repo (`git init && git add . && git commit -m "init" && git push`).
2. On vercel.com → **Add New → Project** → import the repo. Framework is detected automatically; click **Deploy**.
3. **Settings → Domains** → add your domain and set the DNS records Vercel shows (A record / CNAME).
4. Set `siteUrl` in `content/site.ts` to the final domain and push again (canonical URLs, sitemap and OG depend on it).

**Any static host instead (Netlify, cPanel, S3, GitHub Pages):** in `next.config.ts` add
`output: "export"` and `images: { unoptimized: true, formats: [...] }`, run `npm run build`, and upload the `out/` folder.
Set the security headers in your host's config, because `headers()` does not apply to a static export.

## 3. Verification checklist

- [ ] `npm run lint` and `npm run build`: zero errors and warnings; every route shows ○ or ●.
- [ ] Lighthouse in an **Incognito** window on the **production URL**, Mobile and Desktop.
- [ ] PageSpeed Insights (pagespeed.web.dev) on the home page and one course page.
- [ ] Rich Results Test (search.google.com/test/rich-results): Organization/LocalBusiness, FAQPage, Course and BreadcrumbList detected.
- [ ] Google Search Console: verify the domain → submit `https://YOUR-DOMAIN/sitemap.xml`.
- [ ] Google Business Profile: website link points to the new domain.
- [ ] On a real phone at 360px: open every page from the menu and footer (each should open at the top, with no scrolling animation); the form opens WhatsApp and the call button dials.
- [ ] Turn JavaScript off in DevTools: all text is visible and the links work.

## 4. Replace before going live

- [ ] **Logo:** the inline SVG in `components/ui/Logo.tsx` (instructions for using a PNG are inside). Also `app/icon.svg` and `public/icon.svg`.
- [ ] **content/site.ts:**
  - [ ] `siteUrl` (currently `https://www.example.com`)
  - [ ] `email` (`[EMAIL]`)
  - [ ] `phoneDisplay` / `phoneTel` / `whatsapp`: check them. WhatsApp must be 12 digits starting with 91, digits only; the build fails otherwise.
  - [ ] `geo`: exact lat/lng from Google Maps (right-click your pin)
  - [ ] `timings`, `openingHours`
  - [ ] `admissionsMonth`
  - [ ] **Course fees** (every `₹[…]`), durations, batches, syllabus
  - [ ] `stats`: 500+ students, 10+ years. *Use only if true — misleading claims can cause legal and trust issues.*
  - [ ] `foundedYear`
  - [ ] FAQ about certificates: write your real certification/recognition details, and only if they are true
  - [ ] `social` links (`[PAGE]`, `[HANDLE]`, `[CHANNEL]`); delete any you don't use
- [ ] **Testimonials:** replace with real student reviews (with permission). Don't add Review/Rating schema for them.
- [ ] **Hero badges:** "500+ Students" comes from stats; "Certificate on Completion" should only appear if true.
- [ ] **All photos:** replace the Unsplash test photos with real photos of your institute (see Photos above). Use real student photos in reviews only with permission, or delete the `photo` lines.
- [ ] **Map:** in Google Maps → Share → Embed a map, copy the `src` into `mapEmbedUrl`; put the place link in `mapLink`.
- [ ] **Analytics (optional):** add it with `next/script strategy="lazyOnload"` (see the comment in `app/layout.tsx`).
