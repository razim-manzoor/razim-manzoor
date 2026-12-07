"use client";

import { useState, type KeyboardEvent } from "react";
import { trackPortfolioEvent } from "@/lib/telemetry";

export interface SpecimenMetric {
  label: string;
  value: string;
  toneClass: string;
}

export interface SpecimenBar {
  label: string;
  ratio: number;
  value: string;
  barClass: string;
  labelClass?: string;
  valueClass?: string;
}

export interface SpecimenSlice {
  id: string;
  tabLabel: string;
  sectionTitle: string;
  sectionMeta: string;
  kpis: [SpecimenMetric, SpecimenMetric, SpecimenMetric];
  bars: [SpecimenBar, SpecimenBar, SpecimenBar];
  footnote: string;
}

interface SpecimenPlateProps {
  projectId: string;
  brandTitle: string;
  ariaLabel: string;
  tabsAriaLabel: string;
  slices: SpecimenSlice[];
}

export function SpecimenPlate({
  projectId,
  brandTitle,
  ariaLabel,
  tabsAriaLabel,
  slices,
}: SpecimenPlateProps) {
  const [active, setActive] = useState(slices[0]?.id ?? "");
  const current = slices.find((slice) => slice.id === active) ?? slices[0];
  const panelId = `${projectId}-specimen-panel`;

  const selectSlice = (sliceId: string) => {
    setActive(sliceId);
    trackPortfolioEvent("specimen_slice", { project: projectId, slice: sliceId });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % slices.length
        : (index - 1 + slices.length) % slices.length;
    const nextId = slices[nextIndex].id;
    selectSlice(nextId);
    document.getElementById(`${projectId}-tab-${nextId}`)?.focus();
  };

  return (
    <div
      className="relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden bg-white text-[#172c3a]"
      aria-label={ariaLabel}
    >
      {/* Ink Header + Slicer Tabs */}
      <div className="flex min-w-0 items-center justify-between gap-2 bg-[#0f1e2e] px-3.5 py-2 text-white">
        <p className="min-w-0 truncate text-[12px] font-semibold leading-snug tracking-tight text-white">
          {brandTitle}
        </p>
        <div role="tablist" aria-label={tabsAriaLabel} className="flex shrink-0 items-center gap-0.5">
          {slices.map((slice, index) => {
            const selected = slice.id === active;
            return (
              <button
                key={slice.id}
                id={`${projectId}-tab-${slice.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectSlice(slice.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`min-h-7 rounded px-2 py-0.5 text-[12px] font-medium leading-snug transition-colors ${
                  selected ? "bg-[#174d67] text-white" : "text-[#b9cad8] hover:text-white"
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
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${projectId}-tab-${current.id}`}
        className="flex min-w-0 flex-1 flex-col justify-between"
      >
        {/* Ruled KPI Strip */}
        <div className="grid min-w-0 grid-cols-3 divide-x divide-[#dce4ec] border-b border-[#dce4ec] px-3.5 py-2.5">
          {current.kpis.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`min-w-0 ${idx === 0 ? "pr-2.5" : idx === 1 ? "px-2.5" : "pl-2.5"}`}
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
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 bg-[#f4f7f8] px-3.5 py-2.5">
          <div className="flex min-w-0 items-center justify-between gap-2 text-[12px] leading-snug">
            <span className="truncate font-semibold text-[#172c3a]">{current.sectionTitle}</span>
            <span className="shrink-0 font-mono text-[#526474]">{current.sectionMeta}</span>
          </div>

          <div className="space-y-1.5 text-[12px] leading-snug tabular-nums">
            {current.bars.map((bar) => (
              <div
                key={bar.label}
                className="grid min-w-0 grid-cols-[76px_minmax(0,1fr)_64px] items-center gap-2"
              >
                <span className={`truncate ${bar.labelClass ?? "text-[#526474]"}`}>{bar.label}</span>
                <div className="h-1.5 overflow-hidden bg-[#dce4ec]">
                  <div
                    className={`h-full w-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${bar.barClass}`}
                    style={{ transform: `scaleX(${bar.ratio})` }}
                  />
                </div>
                <span className={`text-right ${bar.valueClass ?? "font-semibold text-[#172c3a]"}`}>
                  {bar.value}
                </span>
              </div>
            ))}
          </div>

          <p className="truncate border-t border-[#dce4ec] pt-2 text-[12px] leading-snug text-[#526474]">
            {current.footnote}
          </p>
        </div>
      </div>
    </div>
  );
}
