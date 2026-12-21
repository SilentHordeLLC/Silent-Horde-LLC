import { ArrowRight, Diamond } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { siteConfig } from "@/site.config";

type Series = (typeof siteConfig.series)[number];

export function SeriesCard({ series }: { series: Series }) {
  return (
    <article aria-labelledby={`${series.id}-title`} className="min-w-0">
      <Card className="flex h-full flex-col overflow-hidden rounded-md border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] shadow-none transition-colors hover:border-[var(--line-bright)]">
        <div className="horde-series-art relative flex h-40 items-center justify-center border-b border-[var(--line)] lg:h-44">
          <div className="pointer-events-none absolute inset-x-5 flex items-center justify-between text-[var(--line-bright)]" aria-hidden="true">
            <Diamond size={10} /> <Diamond size={10} />
          </div>
          <img src={series.image} alt={`${series.name} artwork`} className={`horde-series-image horde-series-image--${series.id} relative`} loading="lazy" decoding="async" />
        </div>
        <CardContent className="flex flex-1 flex-col p-5 lg:p-6">
          <CardTitle id={`${series.id}-title`} className="horde-display text-[1.4rem] font-normal leading-tight tracking-tight lg:text-[1.58rem]">{series.name}</CardTitle>
          <p className="mb-4 mt-1.5 text-sm text-[var(--muted)]">{series.tagline}</p>
          <a className="mt-auto flex flex-col items-start gap-1 rounded border border-[var(--line)] bg-[var(--base)] px-3 py-2.5 text-[var(--ink)] transition-colors hover:border-[var(--silver)]" href={series.website.href}>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-[.14em]">ENTER <ArrowRight size={15} aria-hidden="true" /></span>
            <span className="max-w-full break-words text-xs text-[var(--silver)]">{series.website.label}</span>
          </a>
        </CardContent>
      </Card>
    </article>
  );
}
