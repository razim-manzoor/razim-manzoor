export type CaseStudySlug = "direct-mail-audit" | "olist-delivery-bi";

export interface BreakdownBar {
  label: string;
  valueLabel: string;
  detail: string;
  ratio: number;
  tone: "primary" | "accent" | "muted" | "amber" | "plum";
}

export interface AuditGroup {
  checks: string;
  category: string;
  summary: string;
  status: string;
}

export const CASE_STUDY_SLUGS: CaseStudySlug[] = [
  "direct-mail-audit",
  "olist-delivery-bi",
];

export const DIRECT_MAIL_STUDY = {
  slug: "direct-mail-audit" as const,
  eyebrow: "Commercial Audit & Python Analytics · Anonymized 6-Account Portfolio",
  title: "Direct-Mail P/L Audit & Response Economics",
  subtitle:
    "Audited 16,637 × 166 historical campaign rows across 6 operating client accounts, isolating scheduled future commitments from matured campaign ROI and verifying 50 mathematical accounting checks with zero rounding drift.",
  metrics: [
    { label: "Active FY Scope", value: "8,297 drops", note: "From 16,637 × 166 raw ledger" },
    { label: "Matured ROI (<= Oct 28)", value: "10.9%", note: "+$723.0k profit vs 8.8% blended" },
    { label: "Audit Matrix", value: "All 50 pass", note: "Rollups, P/L, LTV & lineage" },
    { label: "Total Mail Volume", value: "6,479,101", note: "$0.7331 CPP · 50,905 orders" },
  ],
  cohortIsolation: [
    {
      label: "Matured Drops (<= Oct 28 · 7,769 drops)",
      valueLabel: "+$723.0k · 10.9% ROI",
      detail: "$7.37M net sales on $6.65M realized spend across 50,905 orders",
      ratio: 1,
      tone: "primary" as const,
    },
    {
      label: "Blended Full-Year Ledger (8,297 drops)",
      valueLabel: "+$594.7k · 8.8% ROI",
      detail: "Reflects committed Q4 postage/print spend before orders mature",
      ratio: 0.8225,
      tone: "accent" as const,
    },
    {
      label: "Scheduled Future Drops (> Oct 28 · 528 drops)",
      valueLabel: "-$128.3k committed",
      detail: "Pre-paid postage/production with 0 arrived orders yet",
      ratio: 0.1775,
      tone: "amber" as const,
    },
  ] satisfies BreakdownBar[],
  costAnatomy: [
    {
      label: "Fixed Mailing Drops",
      valueLabel: "$4.75M · 70.1%",
      detail: "Postage $2.52M · Printing $1.37M · Lists $378.4k · Lettershop $251.4k · Data $129.8k",
      ratio: 0.701,
      tone: "accent" as const,
    },
    {
      label: "Product Cost (COGS)",
      valueLabel: "$716.2k · 10.6%",
      detail: "Direct merchandise unit cost across shipped customer orders",
      ratio: 0.106,
      tone: "primary" as const,
    },
    {
      label: "Fulfillment & Shipping",
      valueLabel: "$598.3k · 8.8%",
      detail: "Warehouse pick/pack and outbound customer delivery",
      ratio: 0.088,
      tone: "primary" as const,
    },
    {
      label: "Call Center Handling",
      valueLabel: "$482.6k · 7.1%",
      detail: "Phone-channel sales support across 24,039 inbound phone orders",
      ratio: 0.071,
      tone: "plum" as const,
    },
    {
      label: "Merchant, Royalties & Returns",
      valueLabel: "$230.9k · 3.4%",
      detail: "Payment processing fees, licensing, and $280.4k gross-to-net refund impact",
      ratio: 0.034,
      tone: "muted" as const,
    },
  ] satisfies BreakdownBar[],
  channels: [
    { label: "Direct Mail Reply (Inbound)", valueLabel: "27,619 · 52.6%", detail: "Paper reply forms & checks", ratio: 0.526, tone: "accent" as const },
    { label: "Inbound Call Center (Phone)", valueLabel: "24,039 · 45.8%", detail: "Phone agent-assisted orders", ratio: 0.458, tone: "primary" as const },
    { label: "Online / Web Checkout", valueLabel: "790 · 1.5%", detail: "Digital self-serve conversions", ratio: 0.015, tone: "plum" as const },
    { label: "Unclassified / Other", valueLabel: "689 · 1.3%", detail: "Isolated legacy attribution bucket", ratio: 0.013, tone: "muted" as const },
  ] satisfies BreakdownBar[],
  breakEven: [
    {
      listClass: "Internal (House Files)",
      drops: "3,364 tracked drops",
      beatRate: "66.4% (2,235 / 3,364)",
      avgResp: "1.98% actual vs 1.54% hurdle",
      safetyMargin: "1.45x margin of safety",
    },
    {
      listClass: "External (Rental Lists)",
      drops: "1,277 tracked drops",
      beatRate: "60.6% (774 / 1,277)",
      avgResp: "1.84% actual vs 1.53% hurdle",
      safetyMargin: "1.38x margin of safety",
    },
  ],
  anonymizedLtvAccounts: [
    { account: "Account A", ntfBuyers: "3,717", fePL: "-$8.9k", bePL: "+$37.9k", netLtv: "+$29.0k", ltvPerBuyer: "+$7.80" },
    { account: "Account B", ntfBuyers: "2,632", fePL: "-$19.3k", bePL: "+$46.0k", netLtv: "+$26.7k", ltvPerBuyer: "+$10.13" },
    { account: "Account C", ntfBuyers: "4,524", fePL: "-$42.6k", bePL: "+$57.4k", netLtv: "+$14.8k", ltvPerBuyer: "+$3.26" },
    { account: "Account D", ntfBuyers: "1,519", fePL: "-$24.6k", bePL: "+$19.4k", netLtv: "-$5.2k", ltvPerBuyer: "-$3.45" },
    { account: "Account E", ntfBuyers: "4,168", fePL: "-$73.5k", bePL: "+$17.2k", netLtv: "-$56.2k", ltvPerBuyer: "-$13.50" },
    { account: "Account F", ntfBuyers: "6,573", fePL: "-$235.4k", bePL: "+$20.0k", netLtv: "-$215.4k", ltvPerBuyer: "-$32.76" },
  ],
  auditGroups: [
    {
      checks: "Checks 1–42",
      category: "Rollup Consistency",
      summary: "Verified exact zero-delta reconciliation across 6 dimensions (List, Raw List, Product, Legacy Class, Source Category, Month) × 7 core measures.",
      status: "42 / 42 PASS ($0.00 delta)",
    },
    {
      checks: "Checks 43 & 46–48",
      category: "P/L, Cost & LTV Identities",
      summary: "Confirmed Total Cost = Net Sales − Net P/L, Gross − Refunds = Net Sales, Cost Component Sum, and FE + BE LTV = Net P/L14 across 8,297 / 8,297 rows.",
      status: "4 / 4 PASS (<= $0.02 tol)",
    },
    {
      checks: "Checks 44–45",
      category: "Schema & Key Integrity",
      summary: "Verified zero null measure records across active FY rows and 100% unique drop primary-key population.",
      status: "2 / 2 PASS (0 nulls / 0 dupes)",
    },
    {
      checks: "Checks 49–50",
      category: "Attribution & Baseline Parity",
      summary: "Isolated 370 legacy channel-mismatch rows and 13 sentinel dates ($14.8k) explicitly while matching all 5 baseline portfolio totals.",
      status: "2 / 2 PASS (full disclosure)",
    },
  ] satisfies AuditGroup[],
  caveats: [
    "Confidentiality preservation: Client agency identity, operating brand names, supplier list titles, raw campaign keycodes, and SKU identifiers are redacted and mapped to anonymized tiers (Account A–F). This is an international USD direct-mail portfolio, separate from Dubai-local accounts.",
    "Order-count reconciliation: Channel counts (53,137 gross order touches across reply/phone/web/other) exceed 50,905 net orders because gross touches include multi-channel attribution and refunded/returned orders.",
    "Observational cohort timing: Drops mailed after Oct 28 represent active future schedules whose mail-in response curve had not yet matured at snapshot extraction.",
  ],
};

export const OLIST_STUDY = {
  slug: "olist-delivery-bi" as const,
  eyebrow: "Public Benchmark · Power BI · Star Schema · DuckDB / SQL Validation",
  title: "Olist Marketplace Delivery & Customer Experience BI",
  subtitle:
    "Modeled 99,441 public Brazilian e-commerce orders (86,288 modeled source rows; 83,696 eligible delivered) into a 10-table multi-grain Power BI (version-controlled PBIP / TMDL) star schema where all 102 Power BI metrics matched raw SQL checks.",
  metrics: [
    { label: "Modeled Source Orders", value: "86,288", note: "99,441 raw · 83,696 eligible delivered" },
    { label: "Missed SLA Rate", value: "7.1%", note: "5,930 late of 83,696 (Jan 2017–Jun 2018)" },
    { label: "P90 Total Elapsed", value: "24.1d", note: "Transit stage dominates at 19.9d P90" },
    { label: "DAX-vs-SQL Checks", value: "All 102 pass", note: "Zero drift across 13 filter slices" },
  ],
  stageTails: [
    {
      label: "Transit Stage (Carrier to Customer)",
      valueLabel: "19.9d P90 · 7.5d median",
      detail: "Primary elapsed-time bottleneck across 82,961 valid-stage orders",
      ratio: 0.92,
      tone: "amber" as const,
    },
    {
      label: "Seller Handling (Approval to Carrier)",
      valueLabel: "6.0d P90 · 1.9d median",
      detail: "Warehouse prep and carrier handoff latency",
      ratio: 0.3,
      tone: "primary" as const,
    },
    {
      label: "Payment Approval",
      valueLabel: "1.4d P90 · 0.01d median",
      detail: "Fastest stage; minimal contribution to SLA tail",
      ratio: 0.07,
      tone: "accent" as const,
    },
  ] satisfies BreakdownBar[],
  reviewConfound: [
    {
      label: "Late Orders -> 1–2★ Reviews",
      valueLabel: "64.2% (3,717 / 5,793)",
      detail: "71.9% (4,165) of late-order reviews were submitted BEFORE delivery",
      ratio: 0.642,
      tone: "amber" as const,
    },
    {
      label: "Pre-Delivery Share on Late",
      valueLabel: "71.9% (4,165 / 5,793)",
      detail: "Shows unmet expectations mid-transit drive low ratings — not post-arrival bias",
      ratio: 0.719,
      tone: "plum" as const,
    },
    {
      label: "On-Time Orders -> 1–2★ Reviews",
      valueLabel: "9.5% (7,313 / 77,316)",
      detail: "Only 169 of 77,316 on-time reviewed orders were answered before arrival",
      ratio: 0.095,
      tone: "primary" as const,
    },
  ] satisfies BreakdownBar[],
  starSchema: {
    facts: [
      { table: "Order", grain: "1 row / order (86,288)", role: "SLA compliance, P90 elapsed time, review score & timing flags" },
      { table: "Seller Order", grain: "Single-seller orders (82,633)", role: "Mix-adjusted late gap (+1.8 pp large-seller contrast) & benchmark parity" },
      { table: "Order Item", grain: "Item line grain", role: "Recorded item value reconciled independently from multi-payment rows" },
    ],
    dimensions: [
      "Date",
      "Destination",
      "Comparison Cohort",
      "Seller",
      "Product",
      "Delivery Stage",
      "Order Reference",
    ],
  },
  validationContexts: [
    { context: "Core Calendar & Baseline (7 contexts)", checks: "77 / 77", scope: "Default, 2017, 2018, SP destination, Bed/Bath, Combined, Empty contexts" },
    { context: "Seller Benchmark Cohorts (3 contexts)", checks: "19 / 19", scope: "Large seller, small seller, blank overall gap without single seller selected" },
    { context: "Milestone Stage Tails (3 contexts)", checks: "6 / 6", scope: "Approval, Handling, and Transit P90 + median bounds" },
  ],
  caveats: [
    "Historical public dataset: Uses the public 2016–2018 Brazilian Olist marketplace dataset (BRL). Order funnel: 99,441 raw → 86,288 modeled source → 83,696 eligible delivered → 82,961 valid-stage (82,633 single-seller). Hosted in the broader gcc-omnichannel-retail-control-tower repository as a reusable retail control-tower template.",
    "Non-causal framing: Seller benchmarks establish statistical association and mix-controlled priority for ops investigation, not causal savings or SLA liability.",
  ],
  repoUrl: "https://github.com/razim-manzoor/gcc-omnichannel-retail-control-tower",
};
