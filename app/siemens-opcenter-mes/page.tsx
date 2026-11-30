import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Factory,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import SubpageHero from "../components/SubpageHero";

export const metadata: Metadata = {
  title: "Siemens Opcenter MES",
  description:
    "Official Siemens Alliance Partner for Siemens Opcenter MES (Camstar) and Opcenter APS implementation, upgrades, integration, and European managed support from Portugal.",
};

const OPCENTER_MODULES = [
  {
    title: "Opcenter Execution – Semiconductor",
    subtitle: "Formerly Camstar Semiconductor Suite",
    description:
      "Replace fragmented fab legacy systems with unified wafer- and lot-level tracking, SECS/GEM equipment automation, Statistical Process Control (SPC), and real-time excursion management.",
    highlights: [
      "Front-end wafer fab & back-end assembly/test traceability",
      "Automated tool integration, recipe validation & metrology links",
      "Multi-site global fab templates and excursion alerts",
    ],
    icon: Cpu,
  },
  {
    title: "Opcenter Execution – Medical Devices",
    subtitle: "Paperless eDHR, eBR & EU MDR Readiness",
    description:
      "Streamline regulatory compliance and error-proofing across regulated European medtech plants with fully validated Electronic Device History Records (eDHR) and Electronic Batch Records (eBR).",
    highlights: [
      "Enforced operator certification, line clearance & Poka-Yoke checks",
      "Closed-loop non-conformance, CAPA & audit trail readiness",
      "Aligned with EU MDR 2017/745, ISO 13485 & FDA 21 CFR Part 11",
    ],
    icon: ShieldCheck,
  },
  {
    title: "Opcenter Execution – Electronics",
    subtitle: "Formerly Camstar Electronics Suite",
    description:
      "Deliver high-speed PCB, PCBA, SMT, and box-build manufacturing visibility with component reel verification, moisture-sensitive control, and inline AOI/ICT test integration.",
    highlights: [
      "Feeder & reel validation to eliminate setup errors",
      "Inline automated optical & functional test data capture",
      "Rapid New Product Introduction (NPI) & serialization",
    ],
    icon: Layers,
  },
  {
    title: "Opcenter Execution – Discrete & Core",
    subtitle: "Formerly Camstar Enterprise Platform",
    description:
      "Standardize production execution, quality control, and genealogy across complex discrete manufacturing plants using a scalable, centralized MOM architecture.",
    highlights: [
      "Configurable routing, electronic work instructions & WIP visibility",
      "As-planned vs. as-built genealogy & serialized tracking",
      "Multi-plant European template governance",
    ],
    icon: Factory,
  },
  {
    title: "Opcenter APS (Advanced Planning & Scheduling)",
    subtitle: "Formerly Preactor · Closed-Loop Scheduling",
    description:
      "Connect finite-capacity scheduling directly to shop-floor Opcenter MES execution to resolve bottlenecks dynamically, cut cycle times, and improve on-time delivery.",
    highlights: [
      "Real-time finite capacity scheduling & what-if simulations",
      "Closed-loop feedback between MES shop-floor status & schedule",
      "Reduced changeover waste and improved asset utilization",
    ],
    icon: Workflow,
  },
  {
    title: "Mendix Extensions & FabOrchestrator.AI",
    subtitle: "Low-Code UX & Agentic AI Intelligence",
    description:
      "Extend Siemens Opcenter MES without core rewrites using Mendix low-code applications, Shop Floor Mobility handhelds, and FabOrchestrator.AI copilot intelligence.",
    highlights: [
      "AI Support & Modeling Agents for faster root-cause triage",
      "FabInsight real-time yield & operational telemetry dashboards",
      "Shop-floor mobility on rugged industrial handheld devices",
    ],
    icon: Sparkles,
  },
];

const LIFECYCLE_CAPABILITIES = [
  {
    step: "01",
    title: "Needs Analysis & Blueprinting",
    detail: "Scope definition, gap assessments, conference room pilots (CRP), and Opcenter MOM architecture design.",
  },
  {
    step: "02",
    title: "Camstar-to-Opcenter Upgrades",
    detail: "Zero-disruption migrations from legacy Camstar 3.x–8.x versions to modern Siemens Opcenter 23xx–25xx releases.",
  },
  {
    step: "03",
    title: "Enterprise & Equipment Integration",
    detail: "Closed-loop synchronization with SAP/Oracle ERP, CMMS, LIMS, and automated equipment via SECS/GEM and OPC-UA.",
  },
  {
    step: "04",
    title: "Validation, Cutover & 24/7 Support",
    detail: "Automated systems testing, EU GxP validation, operator training, go-live orchestration, and nearshore Portugal support.",
  },
];

export default function SiemensOpcenterMesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Siemens Alliance Partner · Europe"
        title="Siemens Opcenter MES & MOM Excellence"
        description="Official Siemens Alliance Partner delivering greenfield Siemens Opcenter Execution implementations, legacy Camstar upgrades, Opcenter APS scheduling, and 24/7 managed support from our European hub in Maia, Porto."
        image="/assets/images/siemencealliance01.webp"
        ctaLabel="Consult Our Opcenter COE"
        ctaHref="/contact"
      />

      {/* Alliance Partner & Upgrade Roadmap */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#1c4584]">
              Siemens Alliance Partner · Opcenter COE
            </span>
            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              From Camstar Heritage to Modern{" "}
              <span className="text-[#17ace4]">Siemens Opcenter MES</span>
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Athena Technology Solutions operates a dedicated Siemens Opcenter Center of
              Excellence (COE) supporting manufacturers since Camstar 3.2 through the latest
              Opcenter Execution 24xx/25xx releases. We replace disconnected shop-floor point
              solutions with a unified, compliant Manufacturing Operations Management (MOM)
              backbone.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  End-to-end delivery across Semiconductor, Medical Devices, Electronics & Discrete
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  Seamless ERP, LIMS, CMMS, Mendix, and shop-floor equipment integrations
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  European WET/CET delivery aligned with ISO 9001, ISO 13485, EU MDR & NIS2
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#17ace4]"
              >
                <span>Schedule Opcenter Assessment</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/critical-manufacturing-mes"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-[#15356e] transition hover:border-[#1c4584]"
              >
                <span>Explore Critical Manufacturing MES</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-xl">
              <div className="relative aspect-[16/9] w-full bg-white">
                <Image
                  src="/assets/images/Seimens-Roadmap.webp"
                  alt="Athena Siemens Camstar to Opcenter MES Roadmap"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-4"
                />
              </div>
              <div className="border-t border-[#dbe9f3] bg-[#f5fafd] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#17ace4]">
                  Proven Platform Continuity (2011 – Present)
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Continuous delivery across Camstar 3.2–8.x, Opcenter Semi / Electronics / Medical
                  Suites, Mendix extensions, and Opcenter 2310–2504.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="border-b border-[#dbe9f3] bg-[#f5fafd] py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Opcenter Portfolio
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Industry-Tailored Siemens Opcenter Modules & Accelerators
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OPCENTER_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="flex flex-col rounded-2xl border border-[#dbe9f3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f4fc] text-[#0092d6]">
                    <Icon size={22} />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#17ace4]">
                    {mod.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#15356e]">{mod.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {mod.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#17ace4]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lifecycle Services */}
      <section className="bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              End-to-End Execution
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Full Siemens Opcenter Delivery Lifecycle
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_CAPABILITIES.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#dbe9f3] bg-[#f8fafc] p-6 transition hover:border-[#17ace4] hover:bg-white hover:shadow-md"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1c4584] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#15356e]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-16 rounded-3xl bg-[linear-gradient(135deg,#15356e_0%,#1c4584_60%,#17ace4_140%)] p-8 text-white shadow-xl sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd7f7]">
                  Siemens Opcenter COE · Portugal & EU
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Ready to Modernize or Upgrade Siemens Opcenter MES?
                </h2>
                <p className="text-sm text-[#dbeafe]">
                  Speak with our Opcenter architects for greenfield factory deployments, Camstar
                  version upgrades, Opcenter APS integration, or 24/7 nearshore support.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#15356e] transition hover:bg-[#17ace4] hover:text-white"
              >
                <span>Talk to Opcenter Experts</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
