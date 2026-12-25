"use client";

import { SpecimenPlate, type SpecimenView } from "@/components/SpecimenPlate";

/**
 * Verified anonymized Direct-Mail P/L & Campaign Analytics figures strictly
 * matching executed outputs in lib/case-studies.ts:
 * - 16,637 x 166 raw ledger ingested, 8,297 active FY drops (7,769 matured <= Oct 28 + 528 scheduled future)
 * - 50/50 mathematical accounting & rollup checks passing ($0.00 drift; 13 sentinel dates & 370 legacy channel rows disclosed)
 * - $7.37M net sales, $6.78M cost (70.1% Fixed Mail / 10.6% COGS / 8.8% Fulfillment / 7.1% Call Center / 3.4% Other)
 * - +$723.0k matured (10.9% ROI) - $128.3k future = +$594.7k blended (8.8% ROI)
 * - Break-even hurdle beat rates: 66.4% House Files (1.98% vs 1.54%; 1.45x) vs 60.6% Rental Lists (1.84% vs 1.53%; 1.38x)
 */
function WaterfallChart() {
  return (
    <svg
      viewBox="0 0 460 156"
      className="h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="Waterfall bridge from matured profit of +$723.0k minus $128.3k future scheduled drops to blended FY profit of +$594.7k"
    >
      {/* Subtle Horizontal Gridlines */}
      {[28, 76, 124].map((y) => (
        <line
          key={y}
          x1="28"
          x2="432"
          y1={y}
          y2={y}
          stroke="var(--viz-grid)"
          strokeWidth="1"
          strokeDasharray={y === 124 ? undefined : "3 4"}
        />
      ))}

      {/* Bar 1: Matured (+$723.0k) -> y=34 to 124 (height 90) */}
      <rect x="52" y="34" width="90" height="90" rx="4" fill="var(--viz-emerald)" />
      <text
        x="97"
        y="25"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-emerald)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        +$723.0k
      </text>
      <text x="97" y="76" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--viz-surface)">
        10.9% ROI
      </text>
      <text x="97" y="92" textAnchor="middle" fontSize="11" fill="var(--viz-surface)" opacity="0.88">
        7,769 drops
      </text>
      <text x="97" y="142" textAnchor="middle" fontSize="11.5" fill="var(--viz-muted)">
        Matured ≤Oct 28
      </text>

      {/* Connector 1 -> 2 */}
      <line
        x1="142"
        x2="185"
        y1="34"
        y2="34"
        stroke="var(--viz-muted)"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.6"
      />

      {/* Bar 2: Future Committed (-$128.3k) -> y=34 to 50 (height 16) */}
      <rect x="185" y="34" width="90" height="18" rx="3" fill="var(--viz-amber)" />
      <text
        x="230"
        y="25"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-amber)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        −$128.3k
      </text>
      <text x="230" y="70" textAnchor="middle" fontSize="11" fill="var(--viz-muted)">
        528 future drops
      </text>
      <text x="230" y="142" textAnchor="middle" fontSize="11.5" fill="var(--viz-muted)">
        Pre-paid &gt;Oct 28
      </text>

      {/* Connector 2 -> 3 */}
      <line
        x1="275"
        x2="318"
        y1="52"
        y2="52"
        stroke="var(--viz-muted)"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.6"
      />

      {/* Bar 3: Blended FY (+$594.7k) -> y=52 to 124 (height 72) */}
      <rect x="318" y="52" width="90" height="72" rx="4" fill="var(--viz-teal)" />
      <text
        x="363"
        y="43"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-teal)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        +$594.7k
      </text>
      <text x="363" y="85" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--viz-surface)">
        8.8% ROI
      </text>
      <text x="363" y="101" textAnchor="middle" fontSize="11" fill="var(--viz-surface)" opacity="0.88">
        8,297 drops
      </text>
      <text x="363" y="142" textAnchor="middle" fontSize="11.5" fill="var(--viz-muted)">
        Blended FY
      </text>

      {/* Zero Baseline Label */}
      <text x="22" y="128" textAnchor="end" fontSize="11" fill="var(--viz-muted)">
        $0
      </text>
    </svg>
  );
}

function HurdlesChart() {
  // Scale: 0% -> x=112, 2.5% -> x=392 (width 280 -> 112px per 1%)
  const scaleX = (pct: number) => 112 + pct * 112;
  return (
    <svg
      viewBox="0 0 460 156"
      className="h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="Break-even bullet chart showing House Files at 1.98% actual versus 1.54% hurdle and Rental Lists at 1.84% actual versus 1.53% hurdle, plus 70.1% fixed mail cost split"
    >
      {/* Vertical Axis Ticks */}
      {[0, 1, 2].map((tick) => {
        const x = scaleX(tick);
        return (
          <g key={tick}>
            <line
              x1={x}
              x2={x}
              y1="14"
              y2="86"
              stroke="var(--viz-grid)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x={x} y="10" textAnchor="middle" fontSize="11" fill="var(--viz-muted)">
              {tick}%
            </text>
          </g>
        );
      })}

      {/* Lane 1: House Files */}
      <text x="4" y="34" fontSize="12" fontWeight="600" fill="var(--viz-ink)">
        House Files
      </text>
      <text x="4" y="48" fontSize="11" fill="var(--viz-muted)">
        66.4% beat · 1.45×
      </text>
      <rect x="112" y="25" width="280" height="18" rx="4" fill="var(--viz-grid)" />
      <rect
        x="112"
        y="25"
        width={1.98 * 112}
        height="18"
        rx="4"
        fill="var(--viz-emerald)"
      />
      <line
        x1={scaleX(1.54)}
        x2={scaleX(1.54)}
        y1="20"
        y2="48"
        stroke="var(--viz-ink)"
        strokeWidth="2"
      />
      <text
        x="456"
        y="38"
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-emerald)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        1.98%
      </text>

      {/* Lane 2: Rental Lists */}
      <text x="4" y="70" fontSize="12" fontWeight="600" fill="var(--viz-ink)">
        Rental Lists
      </text>
      <text x="4" y="84" fontSize="11" fill="var(--viz-muted)">
        60.6% beat · 1.38×
      </text>
      <rect x="112" y="61" width="280" height="18" rx="4" fill="var(--viz-grid)" />
      <rect
        x="112"
        y="61"
        width={1.84 * 112}
        height="18"
        rx="4"
        fill="var(--viz-teal)"
      />
      <line
        x1={scaleX(1.53)}
        x2={scaleX(1.53)}
        y1="56"
        y2="84"
        stroke="var(--viz-ink)"
        strokeWidth="2"
      />
      <text
        x="456"
        y="74"
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-teal)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        1.84%
      </text>

      {/* Legend marker note */}
      <line x1="112" x2="112" y1="95" y2="105" stroke="var(--viz-ink)" strokeWidth="2" />
      <text x="119" y="104" fontSize="11" fill="var(--viz-muted)">
        Break-even hurdle (House 1.54% · Rental 1.53%)
      </text>

      {/* Cost Anatomy Stacked Bar ($6.78M total) */}
      <text x="4" y="128" fontSize="11.5" fontWeight="600" fill="var(--viz-ink)">
        Spend mix
      </text>
      <g transform="translate(112, 118)">
        <rect x="0" y="0" width={0.701 * 340} height="12" rx="2" fill="var(--viz-teal)" />
        <rect x={0.701 * 340 + 2} y="0" width={0.106 * 340} height="12" rx="2" fill="var(--viz-emerald)" />
        <rect x={0.807 * 340 + 4} y="0" width={0.088 * 340} height="12" rx="2" fill="var(--viz-emerald)" opacity="0.65" />
        <rect x={0.895 * 340 + 6} y="0" width={0.071 * 340} height="12" rx="2" fill="var(--viz-plum)" />
        <rect x={0.966 * 340 + 8} y="0" width="12" height="12" rx="2" fill="var(--viz-muted)" opacity="0.55" />
      </g>
      <text x="112" y="146" fontSize="11" fill="var(--viz-muted)">
        70.1% Fixed Mail · 19.4% COGS/Ship · 7.1% Phone · 3.4% Other
      </text>
    </svg>
  );
}

function AuditMatrixChart() {
  // 50 checks rendered as 10 x 5 tile grid
  const tiles = Array.from({ length: 50 }, (_, idx) => {
    const col = idx % 10;
    const row = Math.floor(idx / 10);
    const fill =
      idx < 42
        ? "var(--viz-emerald)"
        : idx < 48
          ? "var(--viz-teal)"
          : "var(--viz-amber)";
    return { idx, x: 4 + col * 20, y: 18 + row * 22, fill };
  });

  return (
    <svg
      viewBox="0 0 460 156"
      className="h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="50-check accounting reconciliation matrix: 42 rollup checks, 6 P/L LTV and schema checks, and 2 parity disclosures passing with zero drift"
    >
      <text x="4" y="10" fontSize="11" fontWeight="600" fill="var(--viz-muted)">
        16,637 × 166 ledger · 50 mathematical assertions
      </text>
      {tiles.map((t) => (
        <rect
          key={t.idx}
          x={t.x}
          y={t.y}
          width="15"
          height="16"
          rx="3"
          fill={t.fill}
          opacity={t.idx < 42 ? 0.92 : 1}
        />
      ))}

      {/* Structured Right-Side Summary */}
      <g transform="translate(226, 20)">
        <rect x="0" y="2" width="10" height="10" rx="2" fill="var(--viz-emerald)" />
        <text x="16" y="11" fontSize="12" fontWeight="600" fill="var(--viz-ink)">
          42 / 42 Rollup checks
        </text>
        <text x="16" y="25" fontSize="11" fill="var(--viz-muted)">
          6 dims × 7 measures · $0.00 delta
        </text>

        <rect x="0" y="42" width="10" height="10" rx="2" fill="var(--viz-teal)" />
        <text x="16" y="51" fontSize="12" fontWeight="600" fill="var(--viz-ink)">
          6 / 6 P/L, LTV &amp; keys
        </text>
        <text x="16" y="65" fontSize="11" fill="var(--viz-muted)">
          0 nulls · 0 dupes · ≤$0.02 rounding
        </text>

        <rect x="0" y="82" width="10" height="10" rx="2" fill="var(--viz-amber)" />
        <text x="16" y="91" fontSize="12" fontWeight="600" fill="var(--viz-ink)">
          2 / 2 Parity &amp; lineage
        </text>
        <text x="16" y="105" fontSize="11" fill="var(--viz-muted)">
          13 sentinels · 370 legacy rows flagged
        </text>
      </g>

      <text x="4" y="144" fontSize="11" fill="var(--viz-muted)">
        Identities redacted as Account A–F · full audit table inside case study
      </text>
    </svg>
  );
}

const DIRECT_MAIL_VIEWS: SpecimenView[] = [
  {
    id: "cohorts",
    tabLabel: "Cohorts",
    heroValue: "10.9%",
    heroLabel: "matured ROI vs 8.8% blended",
    heroTone: "text-[var(--viz-emerald)]",
    meta: "8,297 drops",
    footnote: "528 pre-paid future drops isolated from $7.37M matured ledger.",
    chart: <WaterfallChart />,
  },
  {
    id: "hurdles",
    tabLabel: "Hurdles",
    heroValue: "66.4%",
    heroLabel: "house drops beat break-even",
    heroTone: "text-[var(--viz-emerald)]",
    meta: "$6.78M spend",
    footnote: "6.48M pieces mailed ($0.73 CPP) · 50,905 net orders ($144.83 AOV).",
    chart: <HurdlesChart />,
  },
  {
    id: "audit",
    tabLabel: "Audit",
    heroValue: "All 50",
    heroLabel: "accounting checks passed",
    heroTone: "text-[var(--viz-teal)]",
    meta: "$0.00 drift",
    footnote: "Zero rollup discrepancy across 6 anonymized client accounts.",
    chart: <AuditMatrixChart />,
  },
];

export function DirectMailArtifact() {
  return (
    <SpecimenPlate
      projectId="direct-mail-audit"
      brandTitle="Direct-Mail Audit"
      ariaLabel="Interactive Direct-Mail P/L Audit and Response Economics visualization"
      tabsAriaLabel="Direct-mail audit views"
      views={DIRECT_MAIL_VIEWS}
    />
  );
}
