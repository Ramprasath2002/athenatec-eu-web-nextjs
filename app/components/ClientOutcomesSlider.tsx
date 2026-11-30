"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EU_TESTIMONIALS } from "../data/euContent";

export default function ClientOutcomesSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCols, setVisibleCols] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const total = EU_TESTIMONIALS.length;
  // Append leading items so wrapping slides fill multi-column view cleanly
  const extendedItems = [...EU_TESTIMONIALS, ...EU_TESTIMONIALS.slice(0, 2)];

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth < 768) {
        setVisibleCols(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCols(2);
      } else {
        setVisibleCols(3);
      }
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const translatePercent = activeIndex * (100 / visibleCols);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative"
    >
      {/* Carousel Viewport */}
      <div className="overflow-hidden -mx-3 py-1">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${translatePercent}%)` }}
        >
          {extendedItems.map((t, idx) => (
            <div
              key={`${t.name}-${idx}`}
              className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3"
            >
              <div className="flex h-full flex-col rounded-2xl border border-[#dbe9f3] bg-white p-6 shadow-sm transition hover:border-[#17ace4] hover:shadow-md">
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white p-1">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#15356e]">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Prev / Dots / Next */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous client outcome"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe9f3] bg-white text-[#15356e] shadow-sm transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          {EU_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-7 bg-[#17ace4]"
                  : "w-2.5 bg-[#cbd5e1] hover:bg-[#1c4584]/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next client outcome"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe9f3] bg-white text-[#15356e] shadow-sm transition hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
