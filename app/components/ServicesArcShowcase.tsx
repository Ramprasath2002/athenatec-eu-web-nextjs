"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTIONS_DATA } from "../data/euContent";

const CIRCLE_LABELS: Record<string, string> = {
  "critical-manufacturing": "Critical Mfg MES",
  "siemens-opcenter": "Siemens Opcenter",
  "mes-implementation": "Enterprise MES",
  "accelerators-ai": "FabOrchestrator AI",
  "cyber-security": "Cyber Security",
  "managed-services": "Managed Services",
  "equipment-iot": "Equipment & IoT",
};

const SERVICE_LINKS: Record<string, string> = {
  "critical-manufacturing": "/critical-manufacturing-mes",
  "siemens-opcenter": "/siemens-opcenter-mes",
};

// Explicit balanced C-arc coordinates positioned cleanly toward the left edge
const DIFF_POSITIONS: Record<number, { x: number; y: number }> = {
  [-3]: { x: 50, y: 54 },
  [-2]: { x: 150, y: 88 },
  [-1]: { x: 224, y: 162 },
  0: { x: 238, y: 295 },
  1: { x: 224, y: 428 },
  2: { x: 150, y: 502 },
  3: { x: 50, y: 536 },
};

export default function ServicesArcShowcase({
  linkToDetailsPage = false,
}: {
  linkToDetailsPage?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SOLUTIONS_DATA.length;
  const activeService = SOLUTIONS_DATA[activeIndex];

  const hubX = 74;
  const hubY = 295;

  const detailHref =
    SERVICE_LINKS[activeService.id] ??
    (linkToDetailsPage ? `/solutions#${activeService.id}` : `#${activeService.id}`);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="eu-container">
        <div className="rounded-[28px] border border-[#dbe9f3] bg-[#f7fafd] px-6 py-8 sm:px-10 sm:py-12 lg:pl-6 lg:pr-12 lg:py-12 shadow-[0_12px_40px_rgba(21,53,110,0.06)]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Interactive Radial Arc Wheel (Desktop) */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center">
              <div className="relative hidden lg:block h-[590px] w-[340px] select-none">
                {/* Center Brand Emblem Circle */}
                <div
                  style={{
                    left: `${hubX}px`,
                    top: `${hubY}px`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className="absolute z-10 flex h-[104px] w-[104px] items-center justify-center rounded-full border border-slate-100 bg-white shadow-[0_10px_30px_rgba(21,53,110,0.1)]"
                >
                  <Image
                    src="/assets/icons/icon.webp"
                    alt="Athena Technology Solutions"
                    width={54}
                    height={54}
                    className="object-contain"
                  />
                </div>

                {/* Circular Service Nodes along the Semicircle */}
                {SOLUTIONS_DATA.map((service, index) => {
                  let diff = (index - activeIndex + total) % total;
                  if (diff > Math.floor(total / 2)) {
                    diff -= total;
                  }

                  const isActive = diff === 0;
                  const pos = DIFF_POSITIONS[diff] ?? { x: 238, y: 295 };

                  const shortLabel = CIRCLE_LABELS[service.id] ?? service.title;
                  const inactiveBg =
                    Math.abs(diff) % 2 === 1
                      ? "bg-[#1c4584] hover:bg-[#15356e] shadow-[0_10px_24px_rgba(28,69,132,0.26)]"
                      : "bg-[#00a3e0] hover:bg-[#17ace4] shadow-[0_10px_24px_rgba(0,163,224,0.26)]";

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      style={{
                        left: `${pos.x}px`,
                        top: `${pos.y}px`,
                        transform: "translate(-50%, -50%)",
                      }}
                      className={[
                        "absolute flex items-center justify-center rounded-full text-center font-semibold text-white transition-all duration-500 ease-out cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#17ace4]/50",
                        isActive
                          ? "z-20 h-[148px] w-[148px] px-4 bg-[#00a3e0] text-[14.5px] leading-snug shadow-[0_18px_38px_rgba(0,163,224,0.36)] ring-4 ring-white"
                          : `z-10 h-[94px] w-[94px] px-3 text-[11.5px] leading-tight ${inactiveBg}`,
                      ].join(" ")}
                    >
                      <span>{shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile / Tablet Selector Pills */}
              <div className="flex w-full flex-wrap justify-center gap-2 lg:hidden">
                {SOLUTIONS_DATA.map((service, index) => {
                  const isActive = index === activeIndex;
                  const shortLabel = CIRCLE_LABELS[service.id] ?? service.title;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      className={[
                        "rounded-full px-4 py-2 text-xs font-semibold transition",
                        isActive
                          ? "bg-[#00a3e0] text-white shadow-md"
                          : "border border-[#dbe9f3] bg-white text-[#15356e] hover:border-[#17ace4]",
                      ].join(" ")}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Service Showcase Panel */}
            <div className="lg:col-span-7 text-center">
              {/* <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
                Solutions &amp; Services
              </p> */}
              <h2 className="mt-1.5 text-2xl font-bold text-[#15356e] sm:text-3xl">
                Solutions &amp; Services
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Create Connected Manufacturing Experiences Your Operations Trust with Our Team
              </p>

              {/* Featured Visual Card */}
              <div className="mx-auto mt-6 w-full max-w-[700px] rounded-2xl border border-[#dbe9f3] bg-white p-1 shadow-sm">
                <div
                  className={`relative h-[260px] sm:h-[340px] lg:h-[370px] w-full overflow-hidden rounded-xl ${
                    activeService.id === "siemens-opcenter" ? "bg-[#020c27]" : "bg-[#081225]"
                  }`}
                >
                  <Image
                    key={activeService.id}
                    src={activeService.image}
                    alt={activeService.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className={`transition-opacity duration-500 ${
                      activeService.id === "siemens-opcenter"
                        ? "object-contain p-3"
                        : "object-cover"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081225]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#15356e] shadow-sm">
                    {activeService.badge}
                  </span>
                </div>
              </div>

              {/* Active Service Title, Description & Consultation CTA */}
              <div className="mx-auto mt-6 max-w-xl">
                <Link
                  href={detailHref}
                  className="inline-flex items-center gap-2 text-xl font-bold text-[#15356e] transition hover:text-[#17ace4]"
                >
                  <span>{activeService.title}</span>
                  <ArrowRight size={18} />
                </Link>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {activeService.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-[#00a3e0] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(0,163,224,0.3)] transition hover:bg-[#15356e]"
                  >
                    Book a free consultation
                  </Link>
                  <Link
                    href={detailHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dbe9f3] bg-white px-5 py-3 text-sm font-semibold text-[#15356e] transition hover:border-[#17ace4] hover:text-[#17ace4]"
                  >
                    <span>Learn more</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
