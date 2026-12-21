import { ArrowDown, Diamond } from "lucide-react";
import { Impressum } from "@/components/Impressum";
import { SeriesCard } from "@/components/SeriesCard";
import { siteConfig } from "@/site.config";
import "./silent-horde.css";

const Index = () => (
  <div className="horde min-h-screen" id="top">
    <header className="border-b border-[var(--line)] bg-[var(--base)]">
      <div className="horde-shell flex min-h-[68px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-[var(--ink)] sm:gap-3">
          <img src="/branding/seal.svg" className="size-8 sm:size-9" alt="" width="36" height="36" />
          <span className="horde-display text-xs uppercase tracking-[.15em] sm:text-sm">Silent Horde <span className="text-[var(--muted)]">LLC</span></span>
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-8">
          <a className="horde-label horde-nav" href="#series">Series</a>
          <a className="horde-label horde-nav" href="#impressum">Impressum</a>
        </nav>
      </div>
    </header>
    <main>
      <section className="horde-hero relative isolate overflow-hidden border-b border-[var(--line)]" aria-labelledby="page-title">
        <div className="horde-shell relative z-10 flex flex-col items-center pb-12 pt-12 text-center sm:pb-[3.7rem] sm:pt-14">
          <div className="horde-label flex items-center gap-3 text-[var(--silver)]">
            <span className="hidden h-px w-7 bg-[var(--line-bright)] min-[380px]:block" aria-hidden="true" />
            The parent company
            <span className="hidden h-px w-7 bg-[var(--line-bright)] min-[380px]:block" aria-hidden="true" />
          </div>
          <div className="horde-medallion relative my-6 size-[126px] overflow-hidden rounded-full sm:size-[158px]">
            <img className="absolute left-1/2 top-1/2 w-[139%] max-w-none -translate-x-1/2 -translate-y-1/2" src={siteConfig.logo} alt="Silent Horde LLC parent company seal" width="839" height="1024" fetchPriority="high" />
          </div>
          <h1 id="page-title" className="horde-display text-[clamp(2.15rem,7.7vw,5.15rem)] leading-[.98] uppercase tracking-[.045em] text-[var(--ink)]">Silent Horde <span className="text-[var(--silver)]">LLC</span></h1>
          <p className="mt-4 text-sm tracking-[.035em] text-[var(--muted)] sm:text-base">An Ohio Series Limited Liability Company</p>
          <a href="#series" className="horde-label mt-7 inline-flex min-h-11 items-center justify-center gap-3 rounded border border-[var(--line-bright)] bg-[var(--base)] px-5 text-[var(--ink)] transition-colors hover:border-[var(--silver)] hover:bg-[var(--panel)]">
            Explore the series <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center" aria-hidden="true"><span className="size-[7px] translate-y-1/2 rotate-45 border border-[var(--silver)] bg-[var(--base)]" /></div>
      </section>
      <section className="horde-shell pb-16 pt-12 sm:pb-[4.5rem] sm:pt-14" id="series" aria-labelledby="series-title">
        <div className="mb-8 text-center">
          <div className="horde-label mb-2 flex items-center justify-center gap-2 text-[var(--muted)]"><Diamond size={9} aria-hidden="true" /> Company directory <Diamond size={9} aria-hidden="true" /></div>
          <h2 id="series-title" className="horde-display text-4xl tracking-tight text-[var(--ink)] sm:text-[2.75rem]">Our Series</h2>
          <p className="mt-2.5 text-sm text-[var(--muted)]">Three distinct series under Silent Horde LLC.</p>
        </div>
        <div className="mx-auto grid max-w-lg gap-5 md:max-w-none md:grid-cols-3">
          {siteConfig.series.map((series, index) => <SeriesCard key={series.id} series={series} index={index} />)}
        </div>
      </section>
    </main>
    <Impressum />
  </div>
);

export default Index;
