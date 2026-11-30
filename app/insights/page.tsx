import type { Metadata } from "next";
import InsightsClient from "./InsightsClient";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Explore Athena Europe's manufacturing intelligence, Critical Manufacturing MES case studies, EU NIS2 cybersecurity guides, and company news.",
};

export default function InsightsPage() {
  return <InsightsClient />;
}
