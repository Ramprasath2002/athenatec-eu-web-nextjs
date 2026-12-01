import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe2,
  PenTool,
  ShieldCheck,
  TrendingUp,
  Wrench,
} from "lucide-react";
import HomeHero from "./components/HomeHero";
import WhatWeDoSection from "./components/WhatWeDoSection";
import ServicesArcShowcase from "./components/ServicesArcShowcase";
import IndustryExpertiseCarousel from "./components/IndustryExpertiseCarousel";
import ClientOutcomesSlider from "./components/ClientOutcomesSlider";
import EuFaqSection from "./components/EuFaqSection";
import {
  CLIENT_LOGOS,
  DELIVERY_PHASES,
} from "./data/euContent";
import { SITE_INFO } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* 1. Multi-Slide Hero Showcase */}
      <HomeHero />

      {/* 2. Trusted Manufacturing Leaders */}
      <section className="bg-white py-14 border-b border-slate-100">
        <div className="eu-container">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Trusted by Global &amp; European Manufacturing Leaders
          </p>
          <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-4 lg:grid-cols-8">
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex h-16 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/60 px-3 transition hover:border-[#dbe9f3] hover:bg-white"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={48}
                  className="max-h-10 w-auto object-contain opacity-80 transition hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <WhatWeDoSection />

      {/* 4. Strategic Portugal & Critical Manufacturing Spotlight */}
      <section className="bg-white py-20">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              Seamless Manufacturing Transformation from{" "}
              <span className="text-[#17ace4]">Prototyping</span> to European Delivery
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              From our European legal headquarters in Moreira, Maia (Porto)—{" "}
              <strong className="text-[#15356e]">{SITE_INFO.legalEntity}</strong>—Athena
              partners with high-tech and regulated manufacturers across the EU to implement
              Critical Manufacturing MES, Siemens Opcenter MES, enterprise ERP integrations,
              industrial cybersecurity, and Agentic AI orchestration.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  Dedicated Critical Manufacturing &amp; Siemens Opcenter Centers of Excellence
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  WET / CET European business-hour delivery aligned with EU MDR, ISO 13485 &amp; NIS2
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                <span>
                  Proprietary FabOrchestrator.AI and Shop Floor Mobility Accelerators
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/critical-manufacturing-mes"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#17ace4]"
              >
                <span>Critical Manufacturing MES</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/siemens-opcenter-mes"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-[#15356e] transition hover:border-[#1c4584]"
              >
                <span>Siemens Opcenter MES</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#dbe9f3] bg-[#081225] shadow-xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/assets/images/Prototyping-to-Delivery.webp"
                  alt="Athena MES prototyping to European factory delivery"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0b1a36] p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#17ace4]">
                      Premier Partner Spotlight
                    </p>
                    <p className="mt-1 text-base font-semibold">
                      Critical Manufacturing MES Center of Excellence
                    </p>
                  </div>
                  <Link
                    href="/critical-manufacturing-mes"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#17ace4] hover:text-[#061428]"
                  >
                    <span>View Capability</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Solutions & Services Radial Arc Showcase */}
      <ServicesArcShowcase linkToDetailsPage />

      {/* 6. Structured 5-Phase EU Delivery Lifecycle */}
      <section className="bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Methodology
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              ISO 9001 Structured Delivery Lifecycle
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {DELIVERY_PHASES.map((phase) => {
              const phaseIcons: Record<string, typeof Compass> = {
                Discover: Compass,
                Design: PenTool,
                Build: Wrench,
                Validate: ShieldCheck,
                Scale: TrendingUp,
              };
              const PhaseIcon = phaseIcons[phase.title] ?? Compass;
              return (
                <div
                  key={phase.step}
                  className="group rounded-2xl border border-[#dbe9f3] bg-[#f8fafc] p-6 transition hover:border-[#17ace4] hover:bg-white hover:shadow-md"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1c4584] text-white transition group-hover:bg-[#17ace4]">
                    <PhaseIcon size={18} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#15356e]">{phase.title}</h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                    {phase.items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#17ace4]" />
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

      {/* 7. Industry Expertise Scroll-Linked Light Carousel */}
      <IndustryExpertiseCarousel />

      {/* 8. Client Outcomes Slider */}
      <section className="border-t border-[#dbe9f3] bg-white py-20">
        <div className="eu-container">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Client Outcomes
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              What Manufacturing Leaders Say
            </h2>
          </div>

          <ClientOutcomesSlider />
        </div>
      </section>

      {/* 9. Portugal Consultation CTA */}
      <section className="bg-white py-16">
        <div className="eu-container">
          <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#15356e_0%,#1c4584_60%,#17ace4_140%)] p-8 text-white shadow-xl sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd7f7]">
                  Portugal · European Delivery Hub
                </span>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Planning a European MES, ERP, or Smart Factory Initiative?
                </h2>
                <p className="text-sm leading-relaxed text-[#dbeafe] sm:text-base">
                  Connect directly with our Portugal architecture and engineering team in Maia,
                  Porto for Critical Manufacturing MES, Siemens Opcenter MES, enterprise
                  integrations, or cybersecurity advisory.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#15356e] transition hover:bg-[#17ace4] hover:text-white"
                >
                  <span>Contact Portugal</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. EU Company FAQ */}
      <EuFaqSection />
    </>
  );
}
