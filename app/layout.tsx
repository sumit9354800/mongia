import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/content/site";
import { validateConfig } from "@/lib/validate-config";
import { organizationGraph } from "@/lib/seo";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BottomNav } from "@/components/ui/BottomNav";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { JsonLd } from "@/components/ui/JsonLd";

// Fails the BUILD (never runtime) if content/site.ts is broken.
validateConfig(SITE_CONFIG);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-poppins",
  adjustFontFallback: true,
});
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: true,
});

const S = SITE_CONFIG;
const defaultTitle = `${S.name} – Computer Training Institute in ${S.seoCity} | Tally, Excel, Python, Web Design`;

export const metadata: Metadata = {
  metadataBase: new URL(S.siteUrl),
  title: { default: defaultTitle, template: `%s | ${S.name}` },
  description: S.description,
  applicationName: S.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: S.name,
    title: defaultTitle,
    description: S.description,
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: S.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1B1B1F",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

/*
 * Analytics: none by default (keeps Lighthouse at 100). If you add one later, load it
 * with next/script strategy="lazyOnload" so it never blocks the page, e.g.
 *   <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXX" strategy="lazyOnload" />
 */

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so reveal animations can start hidden. No-JS users see everything. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-dark focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="min-h-[60vh] outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <BottomNav />
        <RevealObserver />
        <JsonLd data={organizationGraph()} />
      </body>
    </html>
  );
}
