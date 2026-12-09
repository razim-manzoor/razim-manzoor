import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github, ShieldAlert } from "lucide-react";
import NavBar from "@/components/NavBar";
import { DirectMailArtifact } from "@/components/DirectMailArtifact";
import { OlistArtifact } from "@/components/OlistArtifact";
import {
  DIRECT_MAIL_STUDY,
  OLIST_STUDY,
  type BreakdownBar,
  type CaseStudySlug,
} from "@/lib/case-studies";
import { RESUME_URL, WHATSAPP_URL } from "@/lib/contact";
import { USER_DATA } from "@/lib/data";

const toneMap: Record<BreakdownBar["tone"], string> = {
  primary: "bg-[#174d67]",
  accent: "bg-[#047857]",
  amber: "bg-[#a65316]",
  plum: "bg-[#6d4388]",
  muted: "bg-[var(--muted)]",
};

function BreakdownList({ items }: { items: BreakdownBar[] }) {
  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => (
        <div key={item.label} className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="font-medium text-[var(--foreground)]">{item.label}</span>
            <span className="font-semibold tabular-nums text-[var(--accent)]">
              {item.valueLabel}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden bg-[var(--surface-hover)]">
            <div
              className={`h-full origin-left ${toneMap[item.tone]}`}
              style={{ transform: `scaleX(${item.ratio})` }}
            />
          </div>
          <p className="mt-2 text-pretty text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function CaseStudyView({ slug }: { slug: CaseStudySlug }) {
  const isMail = slug === "direct-mail-audit";
  const study = isMail ? DIRECT_MAIL_STUDY : OLIST_STUDY;
  const sibling = isMail ? OLIST_STUDY : DIRECT_MAIL_STUDY;

  return (
    <div id="top" className="portfolio-editorial">
      <a className="portfolio-skip" href="#case-main">
        Skip to content
      </a>
      <NavBar />

      <main id="case-main" tabIndex={-1} className="pt-28 pb-20 sm:pt-32">
        <div className="site-wrap">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
            <Link href="/#work" className="editorial-link">
              <ArrowLeft size={16} aria-hidden="true" /> Back to Selected Work
            </Link>
            <div className="flex flex-wrap items-center gap-5">
              {!isMail && (
                <a
                  href={OLIST_STUDY.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <Github size={16} aria-hidden="true" /> View repository{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                Résumé PDF <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <header className="grid gap-10 border-b border-[var(--border)] pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {study.eyebrow}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                {study.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                {study.subtitle}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border)] pt-6">
                {study.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dt className="text-xs font-medium text-[var(--muted)]">{metric.label}</dt>
                    <dd className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-[var(--foreground)]">
                      {metric.value}
                    </dd>
                    <p className="mt-1 text-pretty text-xs text-[var(--muted)]">{metric.note}</p>
                  </div>
                ))}
              </dl>
            </div>

            <div className="work-media is-interactive">
              {isMail ? <DirectMailArtifact /> : <OlistArtifact />}
            </div>
          </header>

          {isMail ? (
            <>
              <section className="grid gap-12 border-b border-[var(--border)] py-12 lg:grid-cols-2">
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Cohort Maturation Isolation
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Direct-mail drops follow a multi-week response curve. Mixing scheduled future
                    catalog drops carrying pre-paid production/postage costs with matured
                    campaigns masked true return on spend (8.8% blended vs. 10.9% realized).
                  </p>
                  <div className="mt-6">
                    <BreakdownList items={DIRECT_MAIL_STUDY.cohortIsolation} />
                  </div>
                </div>

                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Cost Anatomy &amp; Fulfillment Split
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Separating Fixed Mailing drops (70.1%, $0.7331 CPP across 6.48M pieces)
                    from Variable Fulfillment (29.9%) isolated carrier postage and call-center
                    handling as the primary operational levers.
                  </p>
                  <div className="mt-6">
                    <BreakdownList items={DIRECT_MAIL_STUDY.costAnatomy} />
                  </div>
                </div>
              </section>

              <section className="grid gap-12 border-b border-[var(--border)] py-12 lg:grid-cols-2">
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Inbound Channel Distribution
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Across 50,905 net orders ($144.83 AOV), physical mail-in replies (52.6%)
                    and phone representatives (45.8%) drove 98.4% of gross volume while digital
                    self-serve represented 1.5%.
                  </p>
                  <div className="mt-6">
                    <BreakdownList items={DIRECT_MAIL_STUDY.channels} />
                  </div>
                </div>

                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Break-Even Response Hurdles (4,641 Drops)
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Evaluated observed campaign response rates against per-drop margin break-even
                    requirements to compare retained house lists against cold rental prospecting.
                  </p>
                  <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                    {DIRECT_MAIL_STUDY.breakEven.map((row) => (
                      <div key={row.listClass} className="py-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base font-semibold">{row.listClass}</h3>
                          <span className="text-sm font-semibold text-[var(--accent)]">
                            {row.beatRate}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                          {row.drops} · {row.avgResp} · {row.safetyMargin}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="border-b border-[var(--border)] py-12">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Anonymized Account LTV Economics (Front-End Loss vs. Reorders)
                </h2>
                <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                  Comparing initial customer-acquisition deficit (-$404.3k combined Front-End P/L)
                  against repeat Back-End reorder contribution (+$197.9k) across all six operating
                  accounts (identities masked as Account A–F). Three accounts generate positive
                  lifetime net contribution while higher-CAC tiers require tighter reorder follow-up.
                </p>

                <div className="mt-6 overflow-x-auto border-y border-[var(--border)]">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--muted)]">
                        <th className="py-3 pr-4 font-semibold">Portfolio Tier</th>
                        <th className="py-3 px-4 font-semibold text-right">NTF Buyers</th>
                        <th className="py-3 px-4 font-semibold text-right">Front-End P/L</th>
                        <th className="py-3 px-4 font-semibold text-right">Back-End P/L</th>
                        <th className="py-3 px-4 font-semibold text-right">Net Lifetime</th>
                        <th className="py-3 pl-4 font-semibold text-right">LTV / Buyer</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] tabular-nums">
                      {DIRECT_MAIL_STUDY.anonymizedLtvAccounts.map((row) => (
                        <tr key={row.account}>
                          <td className="py-3 pr-4 font-medium">{row.account}</td>
                          <td className="py-3 px-4 text-right text-[var(--muted)]">
                            {row.ntfBuyers}
                          </td>
                          <td className="py-3 px-4 text-right text-[#a65316] dark:text-[#fbbf24]">
                            {row.fePL}
                          </td>
                          <td className="py-3 px-4 text-right text-[var(--accent)]">{row.bePL}</td>
                          <td className="py-3 px-4 text-right font-semibold">{row.netLtv}</td>
                          <td className="py-3 pl-4 text-right text-[var(--muted)]">
                            {row.ltvPerBuyer}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="border-b border-[var(--border)] py-12">
                <h2 className="text-2xl font-semibold tracking-tight">
                  50-Point Mathematical Audit Matrix
                </h2>
                <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {DIRECT_MAIL_STUDY.auditGroups.map((group) => (
                    <div
                      key={group.checks}
                      className="grid gap-3 py-4 sm:grid-cols-[150px_minmax(0,1fr)_220px] sm:items-center"
                    >
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                        {group.checks}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">{group.category}</p>
                        <p className="mt-1 text-pretty text-xs leading-relaxed text-[var(--muted)]">
                          {group.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] sm:justify-end">
                        <CheckCircle2 size={14} aria-hidden="true" /> {group.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="grid gap-12 border-b border-[var(--border)] py-12 lg:grid-cols-2">
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Stage Latency Breakdown (n = 82,961)
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Splitting end-to-end delivery duration into milestone intervals isolated carrier
                    transit (19.9d P90) as roughly three times the variance of seller handling
                    (6.0d) and over ten times approval (1.4d).
                  </p>
                  <div className="mt-6">
                    <BreakdownList items={OLIST_STUDY.stageTails} />
                  </div>
                </div>

                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Customer Review Timing Confound
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Comparing low-review incidence (1–2★) alongside exact survey submission
                    timestamps proved 71.9% of reviewed late orders received ratings before
                    parcels even arrived — pointing directly to SLA estimate communication.
                  </p>
                  <div className="mt-6">
                    <BreakdownList items={OLIST_STUDY.reviewConfound} />
                  </div>
                </div>
              </section>

              <section className="grid gap-12 border-b border-[var(--border)] py-12 lg:grid-cols-2">
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    10-Table Multi-Grain Star Schema
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Separated three distinct operational grains anchored by seven shared lookup
                    dimensions, eliminating bidirectional relationships and fan-out duplication.
                  </p>
                  <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                    {OLIST_STUDY.starSchema.facts.map((fact) => (
                      <div key={fact.table} className="py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold">{fact.table} Fact</h3>
                          <span className="text-xs font-medium text-[var(--accent)]">
                            {fact.grain}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                          {fact.role}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-pretty text-xs text-[var(--muted)]">
                    Shared dimensions: {OLIST_STUDY.starSchema.dimensions.join(" · ")}
                  </p>
                </div>

                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    102/102 Live DAX-vs-SQL Verification
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-[var(--muted)]">
                    Every Power BI DAX measure was automatically reconciled against independent
                    DuckDB SQL fixtures across calendar, regional, category, seller-size, and stage
                    filter slices.
                  </p>
                  <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                    {OLIST_STUDY.validationContexts.map((ctx) => (
                      <div key={ctx.context} className="py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold">{ctx.context}</h3>
                          <span className="text-xs font-semibold text-[var(--accent)]">
                            {ctx.checks} PASS
                          </span>
                        </div>
                        <p className="mt-1 text-pretty text-xs leading-relaxed text-[var(--muted)]">
                          {ctx.scope}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          <section className="py-10">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <ShieldAlert size={16} className="text-[var(--accent)]" aria-hidden="true" />{" "}
              Scope &amp; Governance Notes
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)]">
              {study.caveats.map((caveat) => (
                <li key={caveat}>{caveat}</li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
              <Link href={`/work/${sibling.slug}`} className="action-secondary">
                Next case study: {sibling.title} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="action-primary"
              >
                Discuss this methodology on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="site-wrap flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <span>
            {USER_DATA.name} · {USER_DATA.location}
          </span>
          <div className="flex flex-wrap gap-5">
            <Link href="/#work" className="hover:text-[var(--foreground)]">
              Selected work
            </Link>
            <Link href="/#dossier" className="hover:text-[var(--foreground)]">
              Background
            </Link>
            <Link href="/services" className="hover:text-[var(--foreground)]">
              Services
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
