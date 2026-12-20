import { serializeJsonLd } from "@/lib/seo";

/** Server-rendered JSON-LD. "<" is escaped so the script tag can't be broken out of. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
