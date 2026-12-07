"use client";

import { useState, type KeyboardEvent } from "react";

type SliceKey = "overview" | "reviews" | "model";

interface SliceMetric {
  label: string;
  value: string;
  toneClass: string;
}

interface SliceBar {
  label: string;
  ratio: number;
  value: string;
  barClass: string;
  labelClass?: string;
  valueClass?: string;
}

interface SliceData {
  id: SliceKey;
  tabLabel: string;
  sectionTitle: string;
  sectionMeta: string;
  kpis: [SliceMetric, SliceMetric, SliceMetric];
  bars: [SliceBar, SliceBar, SliceBar];
  footnote: string;
}

/**
 * Verified Olist Marketplace Delivery BI figures strictly matching
 * R:/Projects/Omnichannel Retail Control Tower/olist/evidence/:
 * - default_kpis.csv (86,288 orders, 83,696 eligible delivered Jan 2017-Jun 2018, 5,930 late, 24.05d P90, 83,109 reviewed)
 * - stage_tails.csv (82,961 valid-stage orders: Approval 1.40d, Handling 6.03d, Transit 19.95d P90)
 * - review_outcomes.csv (Late 64.2% low reviews [3,717/5,793] vs On-time 9.5% [7,313/77,316]; 71.9% [4,165/5,793] pre-delivery)
 * - live_model_validation.json & model_schema.json (10 tables, 102/102 DAX-vs-SQL checks across 13 contexts)
 * - docs/RENDERED_REVIEW.md (82,633 seller cohort orders)
 */
const SLICES: SliceData[] = [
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
  const [active, setActive] = useState<SliceKey>("overview");
  const current = SLICES.find((slice) => slice.id === active) ?? SLICES[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % SLICES.length
        : (index - 1 + SLICES.length) % SLICES.length;
    setActive(SLICES[nextIndex].id);
    const nextTab = document.getElementById(`olist-tab-${SLICES[nextIndex].id}`);
    nextTab?.focus();
  };

  return (
    <div
      className="relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden bg-white text-[#172c3a]"
      aria-label="Interactive Olist Marketplace Delivery BI preview"
    >
      {/* Ink Header + Slicer Tabs */}
      <div className="flex min-w-0 items-center justify-between gap-2 bg-[#0f1e2e] px-3 py-1.5 text-white">
        <p className="min-w-0 truncate text-[12px] font-semibold leading-snug tracking-tight text-white">
          Olist BI
        </p>
        <div
          role="tablist"
          aria-label="Olist report views"
          className="flex shrink-0 items-center gap-0.5"
        >
          {SLICES.map((slice, index) => {
            const selected = slice.id === active;
            return (
              <button
                key={slice.id}
                id={`olist-tab-${slice.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="olist-specimen-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(slice.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`min-h-7 rounded px-2 py-0.5 text-[12px] font-medium leading-snug transition-colors ${
                  selected
                    ? "bg-[#174d67] text-white"
                    : "text-[#b9cad8] hover:text-white"
                }`}
              >
                {slice.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Specimen Body */}
      <div
        id="olist-specimen-panel"
        role="tabpanel"
        aria-labelledby={`olist-tab-${current.id}`}
        className="flex min-w-0 flex-1 flex-col justify-between"
      >
        {/* Ruled KPI Strip */}
        <div className="grid min-w-0 grid-cols-3 divide-x divide-[#dce4ec] border-b border-[#dce4ec] px-3 py-2">
          {current.kpis.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`min-w-0 ${idx === 0 ? "pr-2" : idx === 1 ? "px-2" : "pl-2"}`}
            >
              <span className="block truncate text-[12px] leading-snug text-[#526474]">
                {kpi.label}
              </span>
              <span
                className={`mt-0.5 block truncate text-[20px] font-bold leading-none tabular-nums ${kpi.toneClass}`}
              >
                {kpi.value}
              </span>
            </div>
          ))}
        </div>

        {/* Breakdown Bars */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 bg-[#f4f7f8] px-3.5 py-2">
          <div className="flex min-w-0 items-center justify-between gap-2 text-[12px] leading-snug">
            <span className="truncate font-semibold text-[#172c3a]">
              {current.sectionTitle}
            </span>
            <span className="shrink-0 font-mono text-[#526474]">
              {current.sectionMeta}
            </span>
          </div>

          <div className="space-y-1 text-[12px] leading-snug tabular-nums">
            {current.bars.map((bar) => (
              <div
                key={bar.label}
                className="grid min-w-0 grid-cols-[68px_minmax(0,1fr)_48px] items-center gap-2"
              >
                <span className={`truncate ${bar.labelClass ?? "text-[#526474]"}`}>
                  {bar.label}
                </span>
                <div className="h-1.5 overflow-hidden bg-[#dce4ec]">
                  <div
                    className={`h-full w-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${bar.barClass}`}
                    style={{ transform: `scaleX(${bar.ratio})` }}
                  />
                </div>
                <span
                  className={`text-right ${bar.valueClass ?? "font-semibold text-[#172c3a]"}`}
                >
                  {bar.value}
                </span>
              </div>
            ))}
          </div>

          <p className="truncate border-t border-[#dce4ec] pt-1.5 text-[12px] leading-snug text-[#526474]">
            {current.footnote}
          </p>
        </div>
      </div>
    </div>
  );
}
