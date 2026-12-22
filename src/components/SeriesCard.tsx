import { ArrowRight, Diamond } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { siteConfig } from "@/site.config";

type Series = (typeof siteConfig.series)[number];

export function SeriesCard({ series }: { series: Series }) {
  return (
    <article aria-labelledby={`${series.id}-title`} className={`horde-series-card horde-series-card--${series.id} min-w-0`}>
      <Card className="flex h-full flex-col overflow-hidden rounded-md border-[var(--series-border)] bg-[var(--series-surface)] text-[var(--series-title)] shadow-none">
        <div className="relative flex h-40 items-center justify-center border-b border-[var(--series-rule)] bg-[var(--series-art)] lg:h-44">
          <div className="pointer-events-none absolute inset-x-5 flex items-center justify-between text-[var(--series-art-accent)]" aria-hidden="true">
            <Diamond size={10} /> <Diamond size={10} />
          </div>
          <img src={series.image} alt={`${series.name} artwork`} className={`horde-series-image horde-series-image--${series.id} relative`} loading="lazy" decoding="async" />
        </div>
        <CardContent className="flex flex-1 flex-col p-5 text-center lg:p-6">
          <CardTitle id={`${series.id}-title`} className="horde-display mb-4 text-[1.4rem] font-normal leading-tight tracking-tight lg:text-[1.58rem]">{series.name}</CardTitle>
          <a className="horde-series-enter mt-auto flex flex-col items-center gap-1 rounded border border-[var(--series-border)] bg-[var(--series-button)] px-3 py-2.5 text-[var(--series-button-text)] transition-colors hover:bg-[var(--series-button-hover)] hover:text-[var(--series-button-hover-text)]" href={series.website.href}>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-[.14em]">ENTER <ArrowRight size={15} aria-hidden="true" /></span>
            <span className="max-w-full break-words text-xs">{series.website.label}</span>
          </a>
        </CardContent>
      </Card>
    </article>
  );
}
