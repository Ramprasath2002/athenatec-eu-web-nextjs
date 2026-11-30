import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { INDUSTRIES_DATA } from "../data/euContent";

export const metadata: Metadata = {
  title: "Industry Expertise",
  description:
    "Explore Athena Europe's Industry Expertise: Semiconductor & OSAT, Medical Devices (FDA/MDR), Electronics & High-Tech, Discrete Manufacturing, and Energy/Cleantech.",
};

export default function IndustriesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Industry Expertise · Europe"
        title="Mission-Critical Manufacturing Sectors"
        description="Deep domain engineering for high-tech, medical device, electronics, and precision discrete manufacturing plants across Europe."
        image="/assets/images/discrete-manufacturing.webp"
        ctaLabel="Consult Industry Specialists"
        ctaHref="/contact"
      />

      {/* Sticky Subnav */}
      <section className="border-b border-[#dbe9f3] bg-[#f5fafd] py-4 sticky top-[76px] z-30 backdrop-blur-md">
        <div className="eu-container flex flex-wrap items-center gap-2">
          {INDUSTRIES_DATA.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="rounded-lg border border-[#dbe9f3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#15356e] transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white"
            >
              {ind.title}
            </a>
          ))}
        </div>
      </section>

      {/* Industries Grid */}
      <section className="bg-white py-16">
        <div className="eu-container space-y-24">
          {INDUSTRIES_DATA.map((ind, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={ind.id}
                id={ind.id}
                className="scroll-mt-32 grid items-center gap-12 lg:grid-cols-12"
              >
                <div
                  className={`space-y-6 lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1c4584]">
                    {ind.subtitle}
                  </span>
                  <h2 className="text-3xl font-bold text-[#15356e] sm:text-4xl">
                    {ind.title}
                  </h2>
                  <p className="text-base leading-relaxed text-slate-600">
                    {ind.description}
                  </p>
                  <div className="space-y-4 pt-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#15356e]">
                      Key Solutions & Regulatory Readiness
                    </h3>
                    <ul className="space-y-2.5">
                      {ind.capabilities.map((c: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#17ace4]" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#15356e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1c4584]"
                    >
                      <span>Inquire About {ind.title}</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                <div
                  className={`relative h-[380px] sm:h-[440px] overflow-hidden rounded-2xl border border-slate-200/80 shadow-md lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
