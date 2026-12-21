import { ArrowUpRight, Diamond } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { siteConfig } from "@/site.config";

type Series = (typeof siteConfig.series)[number];

export function SeriesCard({ series, index }: { series: Series; index: number }) {
  return (
    <article aria-labelledby={`${series.id}-title`} className="min-w-0">
      <Card className="flex h-full flex-col overflow-hidden rounded-md border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] shadow-none transition-colors hover:border-[var(--line-bright)]">
        <div className="horde-series-art relative flex h-40 items-center justify-center border-b border-[var(--line)] lg:h-44">
          <span className="horde-label absolute left-3.5 top-3.5 z-10 text-[var(--muted)]">0{index + 1}</span>
          <div className="pointer-events-none absolute inset-x-5 flex items-center justify-between text-[var(--line-bright)]" aria-hidden="true">
            <Diamond size={10} /> <Diamond size={10} />
          </div>
          <img src={series.image} alt={`${series.name} artwork`} className={`horde-series-image horde-series-image--${series.id} relative`} loading="lazy" decoding="async" />
        </div>
        <CardContent className="flex flex-1 flex-col p-5 lg:p-6">
          <CardTitle id={`${series.id}-title`} className="horde-display text-[1.4rem] font-normal leading-tight tracking-tight lg:text-[1.58rem]">{series.name}</CardTitle>
          <a className="horde-site-link mt-3 flex min-h-10 items-center justify-between gap-2 rounded border border-[var(--line)] bg-[var(--base)] px-3 text-xs text-[var(--silver)] transition-colors hover:border-[var(--silver)] hover:text-[var(--ink)] sm:text-sm md:text-xs lg:text-sm" href={series.website.href}>
            <span className="break-all">{series.website.label}</span><ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
          </a>
          {series.related.length > 0 && (
            <div className="mt-4 border-t border-[var(--line)] pt-3.5">
              <p className="horde-label mb-1 text-[var(--muted)]">Associated sites</p>
              <ul>
                {series.related.map((link) => (
                  <li key={link.href}>
                    <a className="inline-flex min-h-8 items-center gap-1.5 text-sm text-[var(--silver)] underline-offset-4 hover:text-[var(--ink)] hover:underline" href={link.href}>
                      {link.label}<ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </article>
  );
}
