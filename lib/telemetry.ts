"use client";

import { track } from "@vercel/analytics";

/**
 * Canonical project slugs for Vercel Analytics funnels:
 * - olist-delivery-bi
 * - direct-mail-audit
 * - wideworld8
 * - deorganica
 * - liquidity-ai
 * - local-rag
 */
export type CanonicalProjectSlug =
  | "olist-delivery-bi"
  | "direct-mail-audit"
  | "wideworld8"
  | "deorganica"
  | "liquidity-ai"
  | "local-rag";

type EventProps = Record<string, string | number | boolean>;

export function trackPortfolioEvent(name: string, props?: EventProps): void {
  try {
    track(name, props);
  } catch {
    // Telemetry is strictly best-effort and must never interrupt user actions.
  }
}
