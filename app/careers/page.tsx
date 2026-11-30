import type { Metadata } from "next";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore MES, Critical Manufacturing, industrial IoT, ERP, and Agentic AI career opportunities in Maia, Porto, Portugal and across Europe.",
};

export default function CareersPage() {
  return <CareersClient />;
}
