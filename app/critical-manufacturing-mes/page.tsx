import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  DatabaseZap,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SubpageHero from "../components/SubpageHero";

export const metadata: Metadata = {
  title: "Critical Manufacturing MES",
  description:
    "Premier Implementation Partner for Critical Manufacturing MES in Europe. Greenfield deployments, multi-site templates, SECS/GEM IoT automation, ERP integration, and Porto Center of Excellence.",
};

const CMF_CAPABILITIES = [
  {
    title: "Greenfield Architecture & Multi-Site Templates",
    description:
      "Design scalable Critical Manufacturing MES factory models, routing, WIP genealogy, durable/reticle control, and reusable multi-plant European rollout templates.",
    highlights: [
      "Conference Room Pilots (CRP) & domain modeling workshops",
      "Global template governance across multi-site European plants",
      "Accelerated onboarding for new production lines and NPI",
    ],
    icon: Layers,
  },
  {
    title: "Equipment Integration & Industrial IoT",
    description:
      "Connect process tools, metrology stations, and shop-floor automation directly to CM MES for real-time telemetry, recipe verification, and zero manual transcription.",
    highlights: [
      "SECS/GEM, OPC-UA, Modbus, RS-232 & XML/CSV protocol drivers",
      "Automated lot/equipment state synchronization & alarm handling",
      "Cleanroom and high-throughput fab automation readiness",
    ],
    icon: Cpu,
  },
  {
    title: "SAP & Oracle ERP Synchronization",
    description:
      "Eliminate batch delays between enterprise planning and shop-floor execution with real-time bidirectional synchronization across SAP and Oracle Cloud ERP.",
    highlights: [
      "Production orders, material logistics & inventory movements",
      "Maintenance models, parts traceability & quality holds",
      "Closed-loop LIMS, Camline & metrology integrations",
    ],
    icon: DatabaseZap,
  },
  {
    title: "Custom UI, Automated Testing & Hypercare",
    description:
      "Extend CM MES with tailored operator workflows, Shop Floor Mobility handheld apps, automated regression test suites, and 24/7 nearshore support from Porto.",
    highlights: [
      "Custom Angular/TypeScript UI widgets & .NET backend extensions",
      "Automated Systems Testing Suite for zero-defect releases",
      "24/7 SLA-backed hypercare & version upgrade execution",
    ],
    icon: Sparkles,
  },
  {
    title: "Regulated eDHR, eBR & EU Compliance",
    description:
      "Deliver full end-to-end genealogy, training verification, and paperless electronic records for Europe's strictest medical device and high-tech standards.",
    highlights: [
      "Electronic Device History Records (eDHR) & eBR workflows",
      "EU MDR 2017/745, ISO 13485 & FDA 21 CFR Part 11 readiness",
      "EU Battery Passport & cleanroom traceability support",
    ],
    icon: ShieldCheck,
  },
  {
    title: "FabOrchestrator.AI for CM MES",
    description:
      "Layer agentic AI orchestration on top of Critical Manufacturing MES without core rewrites—accelerating modeling impact analysis, yield analytics, and defect triage.",
    highlights: [
      "FabInsight real-time yield & excursion intelligence",
      "AI Support & Modeling Agents for rapid root-cause triage",
      "GDPR-compliant European deployment architectures",
    ],
    icon: Globe2,
  },
];

const SECTORS = [
  {
    name: "Semiconductor & Photonics",
    detail: "Front-end wafer fabs, assembly/test, reticle control, and SECS/GEM tool automation.",
  },
  {
    name: "Medical Devices & Life Sciences",
    detail: "Paperless eDHR/eBR, line clearance, CAPA, and EU MDR / ISO 13485 compliance.",
  },
  {
    name: "Electronics & High-Tech",
    detail: "PCB, PCBA, SMT reel traceability, inline AOI/ICT testing, and box-build serialization.",
  },
  {
    name: "Clean Energy & Gigafactories",
    detail: "Battery cell-to-pack genealogy, solar panel modernization, and EU Battery Passport data.",
  },
];

export default function CriticalManufacturingMesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Critical Manufacturing Premier Partner · Porto CoE"
        title="Critical Manufacturing MES Implementation & Integration"
        description="As a Critical Manufacturing Premier Implementation Partner with a dedicated European hub in Maia, Porto, Athena architects, deploys, integrates, and supports CM MES for complex high-tech factories across Europe."
        image="/assets/images/CMC.webp"
        ctaLabel="Consult Our CM MES CoE"
        ctaHref="/contact"
      />

      {/* Premier Partner & Porto Ecosystem */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#1c4584]">
              <Award size={14} className="text-[#17ace4]" />
              Premier Services Partner · Porto Innovation Corridor
            </span>
            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              Dedicated Critical Manufacturing{" "}
              <span className="text-[#17ace4]">Center of Excellence</span>
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Located in Moreira, Maia (Porto)—right in Critical Manufacturing&apos;s home
              innovation ecosystem—Athena&apos;s European entity delivers certified CM MES
              architecture, equipment automation, enterprise ERP connectors, and sustained
              nearshore operations across WET and CET business hours.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  Recognized Critical Manufacturing Partner of Knowledge &amp; Partner of Marketing
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  Proven global multi-site CM MES rollouts across semiconductors, medtech &amp; solar
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  ISO 9001 structured 5-phase delivery with automated regression testing
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#17ace4]"
              >
                <span>Plan Your CM MES Program</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/siemens-opcenter-mes"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-[#15356e] transition hover:border-[#1c4584]"
              >
                <span>Explore Siemens Opcenter MES</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-3xl border border-[#dbe9f3] bg-[#081225] shadow-xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/assets/images/CMC1.webp"
                  alt="Athena Critical Manufacturing Premier Implementation Partner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0b1a36] p-5 text-white flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#17ace4]">
                    Premier Implementation Partner
                  </p>
                  <p className="mt-0.5 text-sm text-slate-200">
                    End-to-end CM MES architecture, upgrades &amp; European nearshore CoE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CM MES Capabilities */}
      <section className="border-b border-[#dbe9f3] bg-[#f5fafd] py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Capabilities & Accelerators
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Full-Spectrum Critical Manufacturing MES Services
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CMF_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="flex flex-col rounded-2xl border border-[#dbe9f3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f4fc] text-[#0092d6]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#15356e]">{cap.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {cap.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {cap.highlights.map((pt) => (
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

      {/* Target Sectors & CTA */}
      <section className="bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Industry Focus
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              High-Complexity Industries We Empower with CM MES
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl border border-[#dbe9f3] bg-[#f8fafc] p-6 transition hover:border-[#17ace4] hover:bg-white hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[#15356e]">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-[linear-gradient(135deg,#15356e_0%,#1c4584_60%,#17ace4_140%)] p-8 text-white shadow-xl sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd7f7]">
                  Critical Manufacturing CoE · Maia, Porto
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Launch or Scale Critical Manufacturing MES Across Europe
                </h2>
                <p className="text-sm text-[#dbeafe]">
                  Connect with our Portugal architects for greenfield CM MES design, SECS/GEM
                  equipment integration, SAP/Oracle connectors, or 24/7 hypercare.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#15356e] transition hover:bg-[#17ace4] hover:text-white"
              >
                <span>Contact Porto CM MES Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
