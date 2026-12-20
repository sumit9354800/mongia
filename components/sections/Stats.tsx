import { SITE_CONFIG } from "@/content/site";
import { CounterStats } from "@/components/ui/CounterStats";

export function Stats() {
  return (
    <section id="stats" aria-labelledby="stats-title" className="bg-cream py-8 md:py-16">
      <div className="container-x">
        <h2 id="stats-title" className="sr-only">The institute at a glance</h2>
        {/* Use only if true — misleading claims can cause legal and trust issues. */}
        <CounterStats stats={SITE_CONFIG.stats} />
      </div>
    </section>
  );
}
