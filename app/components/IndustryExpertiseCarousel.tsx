"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INDUSTRIES_DATA } from "../data/euContent";

export default function IndustryExpertiseCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [maxOffset, setMaxOffset] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [manualOffset, setManualOffset] = useState(0);

  // Measure horizontal overflow width
  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = Math.max(
        0,
        trackRef.current.scrollWidth - viewportRef.current.clientWidth
      );
      setMaxOffset(overflow);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Scroll-linked horizontal card movement as page scrolls through section
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      if (!sectionRef.current || maxOffset <= 0) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;

      // Progress 0 when section top enters bottom 85% of screen, 1 when bottom leaves top
      const start = viewportH * 0.85;
      const totalTravel = rect.height + viewportH * 0.55;
      const raw = (start - rect.top) / totalTravel;
      const progress = Math.min(1, Math.max(0, raw));

      setScrollOffset(progress * maxOffset * 0.65);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [maxOffset]);

  const combinedOffset = Math.min(
    maxOffset,
    Math.max(0, scrollOffset + manualOffset)
  );

  const stepCards = (direction: -1 | 1) => {
    const step = 340 * direction;
    setManualOffset((prev) => {
      const target = scrollOffset + prev + step;
      const clamped = Math.min(maxOffset, Math.max(0, target));
      return clamped - scrollOffset;
    });
  };

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#dbe9f3] bg-[#f5fafd] py-20 overflow-hidden"
    >
      <div className="eu-container">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Industry Expertise
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Built for Europe&apos;s Regulated &amp; High-Tech Sectors
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1c4584] transition hover:text-[#17ace4]"
          >
            <span>Explore All Industries</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Scroll-linked + Arrow-controlled Horizontal Card Viewport */}
        <div ref={viewportRef} className="overflow-hidden">
          <div
            ref={trackRef}
            style={{ transform: `translate3d(-${combinedOffset}px, 0, 0)` }}
            className="flex gap-5 transition-transform duration-300 ease-out will-change-transform"
          >
            {INDUSTRIES_DATA.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries#${ind.id}`}
                className="group flex w-[285px] shrink-0 flex-col rounded-2xl border border-[#dbe9f3] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-lg sm:w-[320px] lg:w-[345px]"
              >
                <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 768px) 285px, 345px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#15356e] transition group-hover:text-[#17ace4]">
                  {ind.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-600 line-clamp-3">
                  {ind.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom-Right Navigation Arrows matching Reference */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => stepCards(-1)}
            disabled={combinedOffset <= 2}
            aria-label="Scroll industries left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe9f3] bg-white text-[#15356e] shadow-sm transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => stepCards(1)}
            disabled={combinedOffset >= maxOffset - 2}
            aria-label="Scroll industries right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1c4584] bg-[#1c4584] text-white shadow-sm transition hover:border-[#17ace4] hover:bg-[#17ace4] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
