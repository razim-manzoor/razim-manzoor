"use client";

import { SpecimenPlate, type SpecimenView } from "@/components/SpecimenPlate";

/**
 * Verified Olist Marketplace Delivery BI figures strictly matching
 * lib/case-studies.ts and R:/Projects/Omnichannel Retail Control Tower/olist/evidence/:
 * - 86,288 source orders (83,696 eligible delivered Jan 2017-Jun 2018, 5,930 late = 7.1%, 24.1d P90 elapsed)
 * - Individual non-additive stage P90s across 82,961 valid-stage orders: Approval 1.4d, Handling 6.0d, Transit 19.9d
 * - Review timing confound: Late 64.2% low (3,717/5,793) vs On-time 9.5% (7,313/77,316); 71.9% (4,165/5,793) pre-delivery
 * - 10-table star schema (3 facts: Order 86,288, Seller Order 82,633, Order Item + 7 dimensions), 102/102 DAX = SQL checks
 */
function StageTailChart() {
  // Scale: 0d -> x=96, 26d -> x=396 (300px / 26d = 11.54px/day)
  const scaleX = (days: number) => 96 + days * (300 / 26);
  const p90X = scaleX(24.1);
  return (
    <svg
      viewBox="0 0 460 156"
      className="h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="P90 delivery stage latency chart: Approval 1.4 days, Seller Handling 6.0 days, Transit 19.9 days, compared against 24.1 days total P90 elapsed"
    >
      {/* Vertical Axis Ticks */}
      {[0, 5, 10, 15, 20, 25].map((d) => {
        const x = scaleX(d);
        return (
          <g key={d}>
            <line
              x1={x}
              x2={x}
              y1="20"
              y2="124"
              stroke="var(--viz-grid)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x={x} y="140" textAnchor="middle" fontSize="11" fill="var(--viz-muted)">
              {d}d
            </text>
          </g>
        );
      })}

      {/* 24.1d Total P90 Reference Line */}
      <line
        x1={p90X}
        x2={p90X}
        y1="16"
        y2="126"
        stroke="var(--viz-ink)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        opacity="0.7"
      />
      <text
        x={p90X - 4}
        y="12"
        textAnchor="end"
        fontSize="11"
        fontWeight="600"
        fill="var(--viz-ink)"
      >
        Total P90 · 24.1d
      </text>

      {/* Approval */}
      <text x="4" y="42" fontSize="12" fontWeight="500" fill="var(--viz-muted)">
        Approval
      </text>
      <rect x="96" y="29" width="300" height="18" rx="4" fill="var(--viz-grid)" />
      <rect x="96" y="29" width={Math.max(10, 1.4 * (300 / 26))} height="18" rx="4" fill="var(--viz-teal)" opacity="0.8" />
      <text
        x="456"
        y="42"
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-ink)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        1.4d
      </text>

      {/* Handling */}
      <text x="4" y="75" fontSize="12" fontWeight="500" fill="var(--viz-muted)">
        Handling
      </text>
      <rect x="96" y="62" width="300" height="18" rx="4" fill="var(--viz-grid)" />
      <rect x="96" y="62" width={6.0 * (300 / 26)} height="18" rx="4" fill="var(--viz-teal)" />
      <text
        x="456"
        y="75"
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-ink)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        6.0d
      </text>

      {/* Transit (bottleneck) */}
      <text x="4" y="108" fontSize="12" fontWeight="600" fill="var(--viz-amber)">
        Transit
      </text>
      <rect x="96" y="95" width="300" height="20" rx="4" fill="var(--viz-grid)" />
      <rect x="96" y="95" width={19.9 * (300 / 26)} height="20" rx="4" fill="var(--viz-amber)" />
      <text
        x="456"
        y="109"
        textAnchor="end"
        fontSize="12"
        fontWeight="700"
        fill="var(--viz-amber)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        19.9d
      </text>

      <text x="4" y="153" fontSize="11" fill="var(--viz-muted)">
        Non-additive P90 stage distributions · 82,961 valid-stage orders
      </text>
    </svg>
  );
}

function ReviewConfoundChart() {
  // Scale: 0% -> x=116, 100% -> x=396 (280px)
  const w = (pct: number) => (pct / 100) * 280;
  return (
    <svg
      viewBox="0 0 460 156"
      className="h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="Review timing confound chart: 64.2% low reviews on late orders versus 9.5% on on-time orders, with 71.9% of late reviews submitted before delivery"
    >
      {/* Gridlines */}
      {[0, 25, 50, 75, 100].map((pct) => {
        const x = 116 + w(pct);
        return (
          <g key={pct}>
            <line
              x1={x}
              x2={x}
              y1="16"
              y2="122"
              stroke="var(--viz-grid)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x={x} y="12" textAnchor="middle" fontSize="11" fill="var(--viz-muted)">
              {pct}%
            </text>
          </g>
        );
      })}

      {/* Late Low Reviews */}
      <text x="4" y="37" fontSize="12" fontWeight="600" fill="var(--viz-amber)">
        Late orders
      </text>
      <text x="4" y="50" fontSize="11" fill="var(--viz-muted)">
        1–2★ (3,717/5,793)
      </text>
      <rect x="116" y="25" width="280" height="22" rx="4" fill="var(--viz-grid)" />
      <rect x="116" y="25" width={w(64.2)} height="22" rx="4" fill="var(--viz-amber)" />
      <text
        x="456"
        y="40"
        textAnchor="end"
        fontSize="12"
        fontWeight="700"
        fill="var(--viz-amber)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        64.2%
      </text>

      {/* On-Time Low Reviews */}
      <text x="4" y="75" fontSize="12" fontWeight="500" fill="var(--viz-ink)">
        On-time orders
      </text>
      <text x="4" y="88" fontSize="11" fill="var(--viz-muted)">
        1–2★ (7,313/77,316)
      </text>
      <rect x="116" y="63" width="280" height="22" rx="4" fill="var(--viz-grid)" />
      <rect x="116" y="63" width={w(9.5)} height="22" rx="4" fill="var(--viz-emerald)" />
      <text
        x="456"
        y="78"
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="var(--viz-emerald)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        9.5%
      </text>

      {/* Pre-Delivery Confound Divider */}
      <line x1="4" x2="456" y1="96" y2="96" stroke="var(--viz-border)" strokeWidth="1" />
      <text x="4" y="114" fontSize="11.5" fontWeight="600" fill="var(--viz-plum)">
        Pre-delivery
      </text>
      <text x="4" y="126" fontSize="11" fill="var(--viz-muted)">
        Late scored early
      </text>
      <rect x="116" y="104" width="280" height="18" rx="4" fill="var(--viz-grid)" />
      <rect x="116" y="104" width={w(71.9)} height="18" rx="4" fill="var(--viz-plum)" />
      <text
        x="456"
        y="117"
        textAnchor="end"
        fontSize="12"
        fontWeight="700"
        fill="var(--viz-plum)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        71.9%
      </text>

      <text x="4" y="148" fontSize="11" fill="var(--viz-muted)">
        4,165 of 5,793 late reviews submitted before arrival (vs 169 on-time)
      </text>
    </svg>
  );
}

function StarSchemaChart() {
  const leftDims = [
    { label: "Date", y: 20 },
    { label: "Destination", y: 50 },
    { label: "Cohort", y: 80 },
    { label: "Stage", y: 110 },
  ];
  const rightDims = [
    { label: "Seller", y: 34 },
    { label: "Product", y: 68 },
    { label: "Order Ref", y: 102 },
  ];

  return (
    <svg
      viewBox="0 0 460 156"
      className="h-auto w-full max-w-[460px] select-none"
      role="img"
      aria-label="10-table Power BI star schema diagram linking 7 dimensions to 3 fact tables with 102 of 102 DAX-versus-SQL checks passing"
    >
      {/* Connector Lines Left -> Fact Hub */}
      {leftDims.map((d) => (
        <path
          key={d.label}
          d={`M 98 ${d.y + 11} C 132 ${d.y + 11}, 136 68, 166 68`}
          fill="none"
          stroke="var(--viz-teal)"
          strokeWidth="1.2"
          opacity="0.55"
        />
      ))}

      {/* Connector Lines Right -> Fact Hub */}
      {rightDims.map((d) => (
        <path
          key={d.label}
          d={`M 362 ${d.y + 11} C 328 ${d.y + 11}, 324 68, 294 68`}
          fill="none"
          stroke="var(--viz-teal)"
          strokeWidth="1.2"
          opacity="0.55"
        />
      ))}

      {/* Left Dimensions */}
      {leftDims.map((d) => (
        <g key={d.label}>
          <rect
            x="6"
            y={d.y}
            width="92"
            height="22"
            rx="4"
            fill="var(--viz-surface-alt)"
            stroke="var(--viz-border)"
          />
          <text x="52" y={d.y + 15} textAnchor="middle" fontSize="11.5" fill="var(--viz-ink)">
            {d.label}
          </text>
        </g>
      ))}

      {/* Right Dimensions */}
      {rightDims.map((d) => (
        <g key={d.label}>
          <rect
            x="362"
            y={d.y}
            width="92"
            height="22"
            rx="4"
            fill="var(--viz-surface-alt)"
            stroke="var(--viz-border)"
          />
          <text x="408" y={d.y + 15} textAnchor="middle" fontSize="11.5" fill="var(--viz-ink)">
            {d.label}
          </text>
        </g>
      ))}

      {/* Center Fact Hub */}
      <rect
        x="166"
        y="16"
        width="128"
        height="108"
        rx="7"
        fill="var(--viz-surface-alt)"
        stroke="var(--viz-emerald)"
        strokeWidth="1.5"
      />
      <text
        x="230"
        y="31"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="var(--viz-emerald)"
      >
        3 FACT GRAINS
      </text>

      <rect x="176" y="40" width="108" height="22" rx="3" fill="var(--viz-emerald)" />
      <text x="230" y="55" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--viz-surface)">
        Order · 86,288
      </text>

      <rect x="176" y="68" width="108" height="22" rx="3" fill="var(--viz-teal)" />
      <text x="230" y="83" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--viz-surface)">
        Seller · 82,633
      </text>

      <rect
        x="176"
        y="96"
        width="108"
        height="20"
        rx="3"
        fill="var(--viz-surface)"
        stroke="var(--viz-border)"
      />
      <text x="230" y="110" textAnchor="middle" fontSize="11" fill="var(--viz-ink)">
        Order Item grain
      </text>

      {/* Bottom Validation Pill */}
      <rect x="92" y="133" width="276" height="20" rx="10" fill="var(--viz-surface-alt)" stroke="var(--viz-emerald)" strokeWidth="1" opacity="0.9" />
      <text
        x="230"
        y="147"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--viz-emerald)"
      >
        102 / 102 DAX = SQL checks · 13 filter contexts
      </text>
    </svg>
  );
}

const OLIST_VIEWS: SpecimenView[] = [
  {
    id: "overview",
    tabLabel: "Overview",
    heroValue: "7.1%",
    heroLabel: "missed SLA · 24.1d P90 elapsed",
    heroTone: "text-[var(--viz-amber)]",
    meta: "83,696 orders",
    footnote: "Carrier transit (19.9d P90) drives roughly 3× the tail of seller handling.",
    chart: <StageTailChart />,
  },
  {
    id: "reviews",
    tabLabel: "Reviews",
    heroValue: "64.2%",
    heroLabel: "low reviews on late vs 9.5% on-time",
    heroTone: "text-[var(--viz-plum)]",
    meta: "83,109 rated",
    footnote: "71.9% of late reviews are scored mid-transit before arrival.",
    chart: <ReviewConfoundChart />,
  },
  {
    id: "model",
    tabLabel: "Model",
    heroValue: "10 tables",
    heroLabel: "multi-grain .pbip star schema",
    heroTone: "text-[var(--viz-emerald)]",
    meta: "All 102 pass",
    footnote: "DuckDB/SQL prep reconciled against live DAX with zero parity drift.",
    chart: <StarSchemaChart />,
  },
];

export function OlistArtifact() {
  return (
    <SpecimenPlate
      projectId="olist-delivery-bi"
      brandTitle="Olist BI"
      ariaLabel="Interactive Olist Marketplace Delivery BI visualization"
      tabsAriaLabel="Olist report views"
      views={OLIST_VIEWS}
    />
  );
}
