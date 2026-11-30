import Link from "next/link";
import { ArrowRight, CloudCog, Cpu, Layers, Settings } from "lucide-react";

const WHAT_WE_DO_CARDS = [
  {
    title: "MES & Execution Solutions",
    description:
      "Optimize shop-floor operations with validated enterprise MES execution and visibility.",
    href: "/solutions#mes-implementation",
    icon: Settings,
  },
  {
    title: "Siemens Opcenter MES",
    description:
      "Implement, upgrade, and integrate Opcenter Execution & APS for Industry 4.0.",
    href: "/siemens-opcenter-mes",
    icon: Layers,
  },
  {
    title: "Critical Manufacturing MES",
    description:
      "Deliver greenfield CM MES, multi-site templates, SECS/GEM IoT, and ERP integration.",
    href: "/critical-manufacturing-mes",
    icon: CloudCog,
  },
  {
    title: "AI & Advanced Analytics",
    description:
      "Turn factory telemetry into actionable yield insights with FabOrchestrator.AI.",
    href: "/solutions#accelerators-ai",
    icon: Cpu,
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="border-b border-[#dbe9f3] bg-[linear-gradient(180deg,#f5faff_0%,#ffffff_100%)] py-20">
      <div className="eu-container">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Narrative Column */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4584]">
                What We Do
              </span>
              <span className="h-[2px] w-16 bg-gradient-to-r from-[#17ace4] to-transparent" />
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              End-to-End Solutions for a Smarter Manufacturing Future
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              From Critical Manufacturing &amp; Siemens Opcenter MES to Agentic AI-powered
              insights, we deliver innovative solutions tailored to your European operations.
            </p>

            <div className="pt-2">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#1c4584_0%,#00a3e0_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(23,172,228,0.28)] transition hover:brightness-110"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right 4 Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {WHAT_WE_DO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group flex min-h-[245px] flex-col justify-between rounded-2xl border border-[#e3edf7] bg-white p-6 shadow-[0_8px_28px_rgba(21,53,110,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef8fd] text-[#00a3e0] transition group-hover:bg-[#00a3e0] group-hover:text-white">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 text-[16px] font-bold leading-snug text-[#15356e] group-hover:text-[#1c4584]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6f4fc] text-[#1c4584] transition group-hover:bg-[#00a3e0] group-hover:text-white">
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
