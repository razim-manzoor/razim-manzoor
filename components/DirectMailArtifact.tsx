"use client";

import { SpecimenPlate, type SpecimenSlice } from "@/components/SpecimenPlate";

/**
 * Verified anonymized Direct-Mail P/L & Campaign Analytics figures strictly
 * matching executed outputs in the portfolio audit notebook:
 * - 16,637 x 166 raw ledger ingested, 8,297 active FY drops (7,769 matured <= Oct 28 + 528 scheduled future)
 * - 50/50 mathematical accounting & rollup checks passing ($0.00 drift; 13 sentinel dates & 370 legacy channel rows disclosed)
 * - $7.37M net sales, $6.78M cost (70.1% Fixed Mail / 29.9% Variable), +$594.7k blended (8.8% ROI) vs +$723.0k matured (10.9% ROI)
 * - Break-even hurdle beat rates: 66.4% House Files (2,235/3,364; 1.45x margin) vs 60.6% External Rental (774/1,277; 1.38x)
 */
const DIRECT_MAIL_SLICES: SpecimenSlice[] = [
  {
    id: "cohorts",
    tabLabel: "Cohorts",
    sectionTitle: "Matured vs Committed P/L",
    sectionMeta: "8,297 drops",
    kpis: [
      { label: "Matured ROI", value: "10.9%", toneClass: "text-[#047857]" },
      { label: "Committed", value: "-$128.3k", toneClass: "text-[#a65316]" },
      { label: "Audit Matrix", value: "50 / 50", toneClass: "text-[#174d67]" },
    ],
    bars: [
      {
        label: "Matured",
        ratio: 1,
        value: "+$723.0k",
        barClass: "bg-[#047857]",
        labelClass: "font-semibold text-[#047857]",
        valueClass: "font-bold text-[#047857]",
      },
      { label: "Blended FY", ratio: 0.823, value: "+$594.7k", barClass: "bg-[#174d67]/85" },
      {
        label: "Future >Oct",
        ratio: 0.177,
        value: "-$128.3k",
        barClass: "bg-[#a65316]",
        labelClass: "font-semibold text-[#a65316]",
        valueClass: "font-bold text-[#a65316]",
      },
    ],
    footnote: "528 scheduled drops isolated from matured 10.9% ROI",
  },
  {
    id: "economics",
    tabLabel: "Hurdles",
    sectionTitle: "Break-Even & Channel Split",
    sectionMeta: "$6.78M spend",
    kpis: [
      { label: "Fixed Mail", value: "70.1%", toneClass: "text-[#174d67]" },
      { label: "House Beat", value: "66.4%", toneClass: "text-[#047857]" },
      { label: "Avg Order", value: "$144.83", toneClass: "text-[#6d4388]" },
    ],
    bars: [
      {
        label: "House Files",
        ratio: 0.664,
        value: "66.4%",
        barClass: "bg-[#047857]",
        labelClass: "font-semibold text-[#047857]",
        valueClass: "font-bold text-[#047857]",
      },
      { label: "Rental Lists", ratio: 0.606, value: "60.6%", barClass: "bg-[#174d67]/85" },
      { label: "Phone Share", ratio: 0.458, value: "45.8%", barClass: "bg-[#6d4388]" },
    ],
    footnote: "6.48M pieces mailed ($0.73 CPP) · 50,905 net orders",
  },
  {
    id: "audit",
    tabLabel: "Audit",
    sectionTitle: "Accounting Verification",
    sectionMeta: "16,637 rows",
    kpis: [
      { label: "Checks Pass", value: "50 / 50", toneClass: "text-[#047857]" },
      { label: "Sentinels", value: "13 rows", toneClass: "text-[#a65316]" },
      { label: "Attr Flag", value: "370 rows", toneClass: "text-[#6d4388]" },
    ],
    bars: [
      { label: "Rollups", ratio: 1, value: "42 / 42", barClass: "bg-[#047857]" },
      { label: "P/L & LTV", ratio: 1, value: "6 / 6", barClass: "bg-[#174d67]/85" },
      { label: "Lineage", ratio: 1, value: "2 / 2", barClass: "bg-[#174d67]/75" },
    ],
    footnote: "Zero rollup drift across 6 dimensions & 7 measures",
  },
];

export function DirectMailArtifact() {
  return (
    <SpecimenPlate
      projectId="direct-mail"
      brandTitle="Direct-Mail Audit"
      ariaLabel="Interactive Direct-Mail P/L Audit and Response Economics preview"
      tabsAriaLabel="Direct-mail audit views"
      slices={DIRECT_MAIL_SLICES}
    />
  );
}
