import type { siteConfig } from "@/site.config";

type Series = (typeof siteConfig.series)[number];

export function SeriesLink({ series }: { series: Series }) {
  const titleId = `${series.id}-title`;
  const descriptionId = `${series.id}-description`;

  return (
    <a
      href={series.website.href}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={`horde-series-link horde-series-link--${series.id} flex h-full flex-col items-center rounded-lg px-2 py-2 text-center`}
    >
      <img
        src={series.image}
        alt=""
        width={152}
        height={152}
        loading="lazy"
        decoding="async"
        className={`horde-series-logo horde-series-logo--${series.id} size-36 object-contain sm:size-[152px]`}
      />
      <h3 id={titleId} className="horde-display mt-5 text-xl leading-tight text-[var(--ink)] lg:text-2xl">{series.name}</h3>
      <p id={descriptionId} className="mt-2 max-w-[240px] text-sm leading-relaxed text-[var(--silver)]">{series.description}</p>
    </a>
  );
}
