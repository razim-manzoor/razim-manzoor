"use client";

import { track } from "@vercel/analytics";

type EventProps = Record<string, string | number | boolean>;

export function trackPortfolioEvent(name: string, props?: EventProps): void {
  try {
    track(name, props);
  } catch {
    // Telemetry is strictly best-effort and must never interrupt user actions.
  }
}
