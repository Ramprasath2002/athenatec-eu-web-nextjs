"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EU_FAQS } from "../data/euContent";

export default function EuFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-[#dbe9f3] bg-[#f5fafd] py-20">
      <div className="eu-container">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Header */}
          <div className="space-y-4 lg:col-span-4">
            {/* <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              European Hub · FAQ
            </p> */}
            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Key details about Athena Technology, Unipessoal, Lda. in Portugal, our European MES
              delivery capabilities, and compliance standards.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#17ace4]"
              >
                <span>Ask Our Portugal Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3 lg:col-span-8">
            {EU_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen ? "border-[#17ace4] shadow-md" : "border-[#dbe9f3] shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#15356e]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? "bg-[#17ace4] text-white rotate-180"
                          : "bg-[#e6f4fc] text-[#1c4584]"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
