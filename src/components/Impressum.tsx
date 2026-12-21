import { siteConfig } from "@/site.config";

export function Impressum() {
  return (
    <footer id="impressum" className="border-t border-[var(--line)] bg-[var(--footer)]" aria-labelledby="impressum-title">
      <div className="horde-shell py-10 sm:py-12">
        <h2 id="impressum-title" className="horde-display mb-5 text-3xl text-[var(--ink)]">Impressum</h2>
        <div className="grid gap-6 text-sm leading-relaxed text-[var(--muted)] md:grid-cols-[1fr_1.45fr_1fr]">
          <div>
            <p className="font-semibold text-[var(--ink)]">{siteConfig.name}</p>
            <p>An Ohio Series Limited Liability Company</p>
            <p className="mt-2">Location: Youngstown, Ohio, USA</p>
          </div>
          <address className="not-italic">
            <p>Registered Business Address/Mailing Address:</p>
            <p className="mt-1">
              4496 Mahoning Ave #994<br />
              Youngstown, OH 44515
            </p>
            <p className="mt-2">Email: <a className="text-[var(--silver)] underline underline-offset-4 hover:text-[var(--ink)]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
            <p>Phone: <a className="text-[var(--silver)] underline underline-offset-4 hover:text-[var(--ink)]" href={siteConfig.phone.href}>{siteConfig.phone.label}</a></p>
          </address>
          <div>
            <p className="font-semibold text-[var(--ink)]">Series/Divisions:</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {siteConfig.series.map((series) => <li key={series.id}>{series.name}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-7 border-t border-[var(--line)] pt-5 text-sm leading-relaxed text-[var(--muted)]"><strong className="font-semibold text-[var(--ink)]">Legal Notice:</strong> Silent Horde Solutions, Silent Horde Media, and Silent Horde Publishing operate as series of Silent Horde LLC. All inquiries, contracts, and billing should reference the appropriate series under Silent Horde LLC.</p>
      </div>
    </footer>
  );
}
