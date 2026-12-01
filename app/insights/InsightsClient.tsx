"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { INSIGHTS_DATA } from "../data/euContent";

export default function InsightsClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(INSIGHTS_DATA.map((i) => i.category)))];

  const filtered =
    selectedCategory === "All"
      ? INSIGHTS_DATA
      : INSIGHTS_DATA.filter((i) => i.category === selectedCategory);

  const featured = INSIGHTS_DATA.find((i) => i.featured) || INSIGHTS_DATA[0];

  return (
    <>
      <SubpageHero
        eyebrow="Insights & Newsroom · Europe"
        title="Manufacturing Intelligence, Architecture & News"
        description="Stay ahead with technical perspectives on Critical Manufacturing MES, EU NIS2 readiness, ERP integration blueprints, and European industry announcements from our hub in Maia, Porto."
        image="/assets/images/newsroom-banner.webp"
        ctaLabel="Explore European News"
        ctaHref="#insights-grid"
      />

      <section id="insights-grid" className="bg-white py-16">
        <div className="eu-container">
          {/* Featured Article Hero Card */}
          {featured && (
            <div className="mb-16 overflow-hidden rounded-3xl border border-slate-200/90 bg-[#f8fafc] shadow-sm transition hover:shadow-md">
              <div className="grid lg:grid-cols-12 items-center">
                <div className="relative h-64 sm:h-80 lg:h-full lg:col-span-6 min-h-[300px]">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 sm:p-12 lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#17ace4]/15 px-3 py-1 text-xs font-semibold text-[#1c4584]">
                      {featured.badge}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock size={12} />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#15356e] sm:text-3xl leading-snug">
                    <Link href={`/insights/${featured.slug}`} className="hover:text-[#17ace4] transition">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {featured.excerpt}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/insights/${featured.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17ace4] hover:text-[#15356e] transition"
                    >
                      <span>Read Full Insight</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h3 className="text-xl font-bold text-[#15356e]">All Articles & Updates</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#15356e] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#17ace4]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Articles */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:border-[#17ace4]"
              >
                <div className="relative h-48 w-full bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-[#0092d6] uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {item.readTime}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-[#15356e] leading-snug">
                      <Link href={`/insights/${item.slug}`} className="hover:text-[#17ace4] transition">
                        {item.title}
                      </Link>
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 mt-4">
                    <Link
                      href={`/insights/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#17ace4] hover:text-[#15356e] transition"
                    >
                      <span>Read Article</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
