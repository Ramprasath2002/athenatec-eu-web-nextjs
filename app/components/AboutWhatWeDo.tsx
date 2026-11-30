import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  CircuitBoard,
  Cpu,
  HeartPulse,
  Sun,
} from "lucide-react";

const TAILORED_SECTORS = [
  {
    code: "01",
    title: "Semiconductor",
    description:
      "Athena offers comprehensive MES, CMMS, and analytics services for the semiconductor industry, partnering with clients to deliver top solutions.",
    cta: "View Semiconductor MES expertise",
    href: "/industries#semiconductor",
    image: "/assets/images/abstract-futuristic-machine-architecture-render-scaled.webp",
    icon: Cpu,
  },
  {
    code: "02",
    title: "Electronics",
    description:
      "Athena's MES Solutions for the Electronics Industry streamline high-volume production, ensuring product quality and high yield through efficient PCB, PCBA, Mechanical Assembly, box-build, and testing processes.",
    cta: "View Electronics MES expertise",
    href: "/industries#electronics",
    image: "/assets/images/circuit-board-close-up-with-different-components-scaled.webp",
    icon: CircuitBoard,
  },
  {
    code: "03",
    title: "MED Devices",
    description:
      "Athena's proven expertise in medical device manufacturing and rapid implementations helps customers innovate, cut costs, and achieve high-quality products.",
    cta: "View MED Devices MES expertise",
    href: "/industries#medical-devices",
    image:
      "/assets/images/close-up-medical-orthodontist-equipment-modern-bright-office-scaled-e1724922792409.webp",
    icon: HeartPulse,
  },
  {
    code: "04",
    title: "LED / Battery Manufacturing",
    description:
      "Athena excels in addressing complex manufacturing challenges with rapid implementation, delivering a robust, integrated, and scalable data-centric enterprise.",
    cta: "View LED / Battery Manufacturing MES expertise",
    href: "/industries#clean-energy",
    image:
      "/assets/images/smart-microchip-background-motherboard-closeup-technology-remix-scaled-e1735648934586.webp",
    icon: BatteryCharging,
  },
  {
    code: "05",
    title: "Solar",
    description:
      "Solar manufacturing's complexities, such as Applied Materials and SPC, demand advanced analytics and continuous experimentation. Athena's expertise and passion position us to effectively tackle these challenges.",
    cta: "View Solar MES expertise",
    href: "/industries#clean-energy",
    image:
      "/assets/images/beautiful-alternative-energy-plant-with-solar-panels-scaled-e1724923416271.webp",
    icon: Sun,
  },
];

export default function AboutWhatWeDo() {
  return (
    <section className="border-b border-[#dbe9f3] bg-[#f5fafd] py-20">
      <div className="eu-container">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#17ace4]/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#1c4584]">
              What We Do
            </span>
            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              Comprehensive Solutions and Tailored Services
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              The core of our practice includes a full Suite of Professional Services,
              implementing integrated MES, ERP, CMMS, and Smart Factory Analytics, as well as
              Managed Services tailored to fit Customer needs.
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#15356e] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#17ace4]"
          >
            <span>Explore All Services</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Balanced 2 + 3 Bento Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {TAILORED_SECTORS.map((sector, idx) => {
            const Icon = sector.icon;
            const spanClass = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <Link
                key={sector.title}
                href={sector.href}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-xl ${spanClass}`}
              >
                <div className="relative h-52 w-full overflow-hidden bg-[#081225]">
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    sizes={idx < 2 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 33vw"}
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081225]/60 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#081225]/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <Icon size={14} className="text-[#17ace4]" />
                    <span>{sector.code}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-xl font-bold text-[#15356e] transition group-hover:text-[#1c4584]">
                      {sector.title}
                    </h3>
                    <span className="mt-2.5 block h-0.5 w-10 bg-[#dbe9f3] transition-colors group-hover:bg-[#17ace4]" />
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {sector.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="text-xs font-bold text-[#1c4584] transition group-hover:text-[#17ace4]">
                      {sector.cta}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6f4fc] text-[#1c4584] transition group-hover:bg-[#00a3e0] group-hover:text-white">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
