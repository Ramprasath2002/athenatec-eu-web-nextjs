import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { SOLUTIONS_DATA } from "../data/euContent";

export const metadata: Metadata = {
  title: "Solutions & Services",
  description:
    "Explore Athena Europe's Solutions & Services: Critical Manufacturing MES, Enterprise MES Implementation, FabOrchestrator.AI, Cyber Security (NIS2/ISO 27001), and Nearshore Managed Services.",
};

export default function SolutionsPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Solutions & Services · Europe"
        title="Enterprise MES, AI & Cybersecurity Services"
        description="Purpose-built manufacturing technology solutions delivered from Portugal across Europe—combining Critical Manufacturing MES excellence, Agentic AI, and ISO-aligned managed services."
        image="/assets/images/Mes-solution.webp"
        ctaLabel="Request a Portugal Consultation"
        ctaHref="/contact"
      />

      {/* Sticky Solutions Subnav */}
      <section className="border-b border-[#dbe9f3] bg-[#f5fafd] py-4 sticky top-[76px] z-30 backdrop-blur-md">
        <div className="eu-container flex flex-wrap items-center gap-2">
          {SOLUTIONS_DATA.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg border border-[#dbe9f3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#15356e] transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white"
            >
              {item.title}
            </a>
          ))}
        </div>
      </section>

      {/* Solutions Detail Sections */}
      <section className="bg-white py-16">
        <div className="eu-container space-y-24">
          {SOLUTIONS_DATA.map((sol, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={sol.id}
                id={sol.id}
                className="scroll-mt-32 grid items-center gap-12 lg:grid-cols-12"
              >
                <div
                  className={`space-y-6 lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1c4584]">
                    {sol.badge}
                  </span>
                  <h2 className="text-3xl font-bold text-[#15356e] sm:text-4xl">
                    {sol.title}
                  </h2>
                  <p className="text-base leading-relaxed text-slate-600">
                    {sol.summary}
                  </p>
                  <ul className="space-y-3 pt-2">
                    {sol.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#15356e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1c4584]"
                    >
                      <span>Inquire About {sol.title}</span>
                      <ArrowRight size={16} />
                    </Link>
                    {sol.id === "critical-manufacturing" && (
                      <Link
                        href="/critical-manufacturing-mes"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#dbe9f3] px-5 py-3 text-sm font-semibold text-[#15356e] transition hover:border-[#17ace4] hover:text-[#17ace4]"
                      >
                        <span>Dedicated CM MES Page</span>
                        <ArrowRight size={15} />
                      </Link>
                    )}
                    {sol.id === "siemens-opcenter" && (
                      <Link
                        href="/siemens-opcenter-mes"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#dbe9f3] px-5 py-3 text-sm font-semibold text-[#15356e] transition hover:border-[#17ace4] hover:text-[#17ace4]"
                      >
                        <span>Dedicated Siemens Opcenter Page</span>
                        <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>

                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#081225] shadow-md lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={sol.image}
                    alt={sol.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {sol.id === "siemens-opcenter" && (
                    <div className="absolute right-4 top-4 flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-sm">
                      <Image
                        src="/assets/images/03.webp"
                        alt="Siemens"
                        width={76}
                        height={16}
                        className="h-3.5 w-auto object-contain"
                      />
                      <span className="border-l border-slate-300 pl-2.5 text-[11px] font-bold uppercase tracking-wider text-[#15356e]">
                        Alliance Partner
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
