import type { Metadata } from "next";
import { ServicesPageView } from "@/components/ServicesPageView";

export const metadata: Metadata = {
  title: "Client Services & Scope Planner | Razim Manzoor",
  description:
    "Explore business analysis, Power BI dashboards, workflow automation, applied AI, and custom web builds — plus the time-value estimator.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesPageView />;
}
