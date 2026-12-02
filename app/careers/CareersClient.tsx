"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, ChevronDown, MapPin } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { EU_JOBS } from "../data/euContent";

export default function CareersClient() {
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = ["All", ...Array.from(new Set(EU_JOBS.map((j) => j.department)))];

  const filteredJobs =
    selectedDept === "All"
      ? EU_JOBS
      : EU_JOBS.filter((j) => j.department === selectedDept);

  return (
    <>
      <SubpageHero
        eyebrow="Careers · European Delivery Hub"
        title="Build the Future of Smart Manufacturing in Europe"
        description="Join Athena Technology, Unipessoal, Lda. in Maia, Porto. We offer exceptional engineering challenges across Siemens Opcenter MES & APS, enterprise ERP integrations, and Agentic AI."
        image="/assets/images/Careers-eu.webp"
        ctaLabel="View Open Opportunities"
        ctaHref="#positions"
      />

      <section id="positions" className="bg-white py-16">
        <div className="eu-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
                Open Opportunities
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#15356e] sm:text-3xl">
                Current Roles in Porto, Portugal & Europe
              </h2>
            </div>
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    selectedDept === dept
                      ? "bg-[#15356e] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#17ace4]"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div
                key={job.slug}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-[#17ace4] hover:shadow-md"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#e6f4fc] px-2.5 py-1 text-xs font-semibold text-[#0092d6]">
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={13} className="text-[#17ace4]" />
                        {job.location}
                      </span>
                      <span className="text-xs text-slate-400">· {job.workModel}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#15356e]">{job.title}</h3>
                    <p className="max-w-2xl text-sm text-slate-600 leading-relaxed">
                      {job.overview}
                    </p>
                  </div>
                  <div className="shrink-0 pt-2 sm:pt-0">
                    <Link
                      href={`mailto:careers@athenatec.com?subject=Application for ${encodeURIComponent(job.title)}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#15356e] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1c4584]"
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
                {job.requirements && job.requirements.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Key Qualifications
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {job.requirements.map((req: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#17ace4]" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
