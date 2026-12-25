"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { trackPortfolioEvent } from "@/lib/telemetry";

const ease = [0.16, 1, 0.3, 1] as const;

export interface SpecimenView {
  id: string;
  tabLabel: string;
  heroValue: string;
  heroLabel: string;
  heroTone?: string;
  meta: string;
  footnote: string;
  chart: ReactNode;
}

interface SpecimenPlateProps {
  projectId: string;
  brandTitle: string;
  ariaLabel: string;
  tabsAriaLabel: string;
  views: SpecimenView[];
}

export function SpecimenPlate({
  projectId,
  brandTitle,
  ariaLabel,
  tabsAriaLabel,
  views,
}: SpecimenPlateProps) {
  const [active, setActive] = useState(views[0]?.id ?? "");
  const reduced = useReducedMotion();
  const current = views.find((view) => view.id === active) ?? views[0];
  const panelId = `${projectId}-specimen-panel`;

  const selectView = (viewId: string) => {
    setActive(viewId);
    trackPortfolioEvent("specimen_slice", { project: projectId, slice: viewId });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % views.length
        : (index - 1 + views.length) % views.length;
    const nextId = views[nextIndex].id;
    selectView(nextId);
    document.getElementById(`${projectId}-tab-${nextId}`)?.focus();
  };

  return (
    <div
      className="relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden bg-[var(--viz-surface)] text-[var(--viz-ink)]"
      aria-label={ariaLabel}
    >
      {/* Subtle Theme-Native Header + Sliding Tab Switcher */}
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-[var(--viz-border)] bg-[var(--viz-surface-alt)] px-3.5 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--viz-emerald)]"
          />
          <p className="min-w-0 truncate text-[12px] font-semibold tracking-tight text-[var(--viz-ink)]">
            {brandTitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={tabsAriaLabel}
          className="relative flex shrink-0 items-center gap-0.5 rounded-md border border-[var(--viz-border)] bg-[var(--viz-surface)] p-0.5"
        >
          {views.map((view, index) => {
            const selected = view.id === active;
            return (
              <button
                key={view.id}
                id={`${projectId}-tab-${view.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectView(view.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative z-10 inline-flex min-h-10 items-center justify-center rounded px-2.5 text-[12px] font-medium transition-colors sm:min-h-7 sm:px-2.5 ${
                  selected
                    ? "text-[var(--viz-ink)]"
                    : "text-[var(--viz-muted)] hover:text-[var(--viz-ink)]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`${projectId}-active-pill`}
                    aria-hidden="true"
                    transition={reduced ? { duration: 0 } : { duration: 0.22, ease }}
                    className="absolute inset-0 -z-10 rounded bg-[var(--viz-surface-alt)] ring-1 ring-[var(--viz-border)]"
                  />
                )}
                {view.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Chart Body */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${projectId}-tab-${current.id}`}
        className="flex min-w-0 flex-1 flex-col justify-between px-4 pt-3 pb-3 sm:px-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -3 }}
            transition={{ duration: reduced ? 0 : 0.18, ease }}
            className="flex min-w-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Primary Metric Callout */}
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:flex-nowrap">
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:flex-nowrap">
                <span
                  className={`shrink-0 whitespace-nowrap text-[24px] font-semibold leading-none tracking-tight tabular-nums sm:text-[26px] ${
                    current.heroTone ?? "text-[var(--viz-ink)]"
                  }`}
                >
                  {current.heroValue}
                </span>
                <span className="text-[12px] font-medium leading-snug text-[var(--viz-muted)]">
                  {current.heroLabel}
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] text-[var(--viz-muted)] tabular-nums">
                {current.meta}
              </span>
            </div>

            {/* Crisp Responsive SVG Visualization */}
            <div className="flex min-h-[146px] flex-1 items-center justify-center py-0.5">
              {current.chart}
            </div>

            {/* Grounded Footnote */}
            <p className="border-t border-[var(--viz-border)] pt-2 text-[12px] leading-snug text-[var(--viz-muted)]">
              {current.footnote}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
