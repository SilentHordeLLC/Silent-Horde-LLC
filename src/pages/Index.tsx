import { ArrowDown, Diamond } from "lucide-react";
import { ConstructionAnnouncement } from "@/components/ConstructionAnnouncement";
import { Impressum } from "@/components/Impressum";
import { SeriesLink } from "@/components/SeriesLink";
import { siteConfig } from "@/site.config";
import "./silent-horde.css";

const Index = () => (
  <div className="horde min-h-screen">
    <ConstructionAnnouncement />
    <main>
      <section className="horde-hero relative isolate overflow-hidden border-b border-[var(--line)]" aria-labelledby="page-title">
        <div className="horde-shell relative z-10 flex flex-col items-center pb-12 pt-12 text-center sm:pb-[3.7rem] sm:pt-14">
          <div className="horde-medallion relative mb-6 size-[126px] overflow-hidden rounded-full sm:size-[158px]">
            <img className="absolute left-1/2 top-1/2 w-[139%] max-w-none -translate-x-1/2 -translate-y-1/2" src={siteConfig.logo} alt="Silent Horde LLC seal" width="839" height="1024" fetchPriority="high" />
          </div>
          <h1 id="page-title" className="horde-display text-[clamp(2.15rem,7.7vw,5.15rem)] leading-[.98] uppercase tracking-[.045em] text-[var(--ink)]">Silent Horde <span className="text-[var(--silver)]">LLC</span></h1>
          <p className="mt-4 text-sm tracking-[.035em] text-[var(--muted)] sm:text-base">An Ohio Series Limited Liability Company</p>
          <a href="#series" className="horde-label mt-7 inline-flex min-h-11 items-center justify-center gap-3 rounded border border-[var(--line-bright)] bg-[var(--base)] px-5 text-[var(--ink)] transition-colors hover:border-[var(--silver)] hover:bg-[var(--panel)]">
            Enter the Horde <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center" aria-hidden="true"><span className="size-[7px] translate-y-1/2 rotate-45 border border-[var(--silver)] bg-[var(--base)]" /></div>
      </section>
      <section className="horde-shell pb-16 pt-12 sm:pb-[4.5rem] sm:pt-14" id="series" aria-labelledby="series-title">
        <h2 id="series-title" className="horde-label mb-8 flex items-center justify-center gap-2 text-[var(--muted)] sm:mb-10"><Diamond size={9} aria-hidden="true" /> Company directory <Diamond size={9} aria-hidden="true" /></h2>
        <ul className="mx-auto grid max-w-md gap-y-10 md:max-w-5xl md:grid-cols-3 md:gap-x-8 lg:gap-x-12">
          {siteConfig.series.map((series) => (
            <li key={series.id} className="min-w-0"><SeriesLink series={series} /></li>
          ))}
        </ul>
      </section>
    </main>
    <Impressum />
  </div>
);

export default Index;
