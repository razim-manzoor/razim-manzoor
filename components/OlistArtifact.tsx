"use client";

import { SpecimenPlate, type SpecimenSlice } from "@/components/SpecimenPlate";

/**
 * Verified Olist Marketplace Delivery BI figures strictly matching
 * R:/Projects/Omnichannel Retail Control Tower/olist/evidence/:
 * - default_kpis.csv (86,288 orders, 83,696 eligible delivered Jan 2017-Jun 2018, 5,930 late, 24.05d P90, 83,109 reviewed)
 * - stage_tails.csv (82,961 valid-stage orders: Approval 1.40d, Handling 6.03d, Transit 19.95d P90)
 * - review_outcomes.csv (Late 64.2% low reviews [3,717/5,793] vs On-time 9.5% [7,313/77,316]; 71.9% [4,165/5,793] pre-delivery)
 * - live_model_validation.json & model_schema.json (10 tables, 102/102 DAX-vs-SQL checks across 13 contexts)
 * - docs/RENDERED_REVIEW.md (82,633 seller cohort orders)
 */
const OLIST_SLICES: SpecimenSlice[] = [
  {
    id: "overview",
    tabLabel: "Overview",
    sectionTitle: "Stage Tails (P90)",
    sectionMeta: "83,696 orders",
    kpis: [
      { label: "Missed SLA", value: "7.1%", toneClass: "text-[#a65316]" },
      { label: "P90 Elapsed", value: "24.1d", toneClass: "text-[#174d67]" },
      { label: "Low Reviews", value: "64.2%", toneClass: "text-[#6d4388]" },
    ],
    bars: [
      { label: "Approval", ratio: 0.07, value: "1.4d", barClass: "bg-[#174d67]/75" },
      { label: "Handling", ratio: 0.3, value: "6.0d", barClass: "bg-[#174d67]/85" },
      {
        label: "Transit",
        ratio: 0.92,
        value: "19.9d",
        barClass: "bg-[#a65316]",
        labelClass: "font-semibold text-[#a65316]",
        valueClass: "font-bold text-[#a65316]",
      },
    ],
    footnote: "64.2% low reviews on late vs 9.5% on-time",
  },
  {
    id: "reviews",
    tabLabel: "Reviews",
    sectionTitle: "Review Timing Confound",
    sectionMeta: "83,109 reviewed",
    kpis: [
      { label: "Late Low Rev", value: "64.2%", toneClass: "text-[#a65316]" },
      { label: "On-Time Low", value: "9.5%", toneClass: "text-[#174d67]" },
      { label: "Pre-Delivery", value: "71.9%", toneClass: "text-[#6d4388]" },
    ],
    bars: [
      {
        label: "Late low",
        ratio: 0.642,
        value: "64.2%",
        barClass: "bg-[#a65316]",
        labelClass: "font-semibold text-[#a65316]",
        valueClass: "font-bold text-[#a65316]",
      },
      { label: "On-time", ratio: 0.095, value: "9.5%", barClass: "bg-[#174d67]/85" },
      { label: "Early ans.", ratio: 0.719, value: "71.9%", barClass: "bg-[#6d4388]" },
    ],
    footnote: "4,165 of 5,793 late reviews scored pre-delivery",
  },
  {
    id: "model",
    tabLabel: "Model",
    sectionTitle: "Star Schema Grains",
    sectionMeta: ".pbip / DuckDB",
    kpis: [
      { label: "Star Schema", value: "10 tables", toneClass: "text-[#174d67]" },
      { label: "DAX = SQL", value: "102/102", toneClass: "text-[#047857]" },
      { label: "Contexts", value: "13 pass", toneClass: "text-[#174d67]" },
    ],
    bars: [
      { label: "Orders", ratio: 1, value: "86,288", barClass: "bg-[#174d67]/85" },
      { label: "Stages", ratio: 0.96, value: "82,961", barClass: "bg-[#174d67]/75" },
      {
        label: "Sellers",
        ratio: 0.95,
        value: "82,633",
        barClass: "bg-[#047857]",
        labelClass: "font-semibold text-[#047857]",
        valueClass: "font-bold text-[#047857]",
      },
    ],
    footnote: "Order, item & seller grains · 0 parity drift",
  },
];

export function OlistArtifact() {
  return (
    <SpecimenPlate
      projectId="olist"
      brandTitle="Olist BI"
      ariaLabel="Interactive Olist Marketplace Delivery BI preview"
      tabsAriaLabel="Olist report views"
      slices={OLIST_SLICES}
    />
  );
}
