"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Linkedin, X } from "lucide-react";
import {
  ADVISORY_BOARD,
  EXECUTIVE_LEAD,
  EXECUTIVE_TEAM,
  STRATEGIC_COLLABORATORS,
} from "../data/euContent";

type LeaderProfile = {
  name: string;
  role: string;
  image: string;
  bio: string;
  fullBio?: string;
  linkedin?: string;
};

export default function LeadershipShowcase() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);

  return (
    <>
      {/* Executive Team */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="eu-container space-y-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Executive Team
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Leadership Committed to European Delivery Excellence
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Proven manufacturing technology executives guiding digital factory transformations
              across Europe and globally.
            </p>
          </div>

          {/* Featured Founder & CEO Spotlight Card */}
          <div className="overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-[0_14px_44px_rgba(21,53,110,0.08)]">
            <div className="grid lg:grid-cols-12">
              <div className="relative aspect-[9/10] w-full overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-[410px] lg:h-full lg:col-span-4">
                <Image
                  src={EXECUTIVE_LEAD.image}
                  alt={EXECUTIVE_LEAD.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1c4584]">
                    {EXECUTIVE_LEAD.role}
                  </span>
                  {EXECUTIVE_LEAD.linkedin && (
                    <a
                      href={EXECUTIVE_LEAD.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#15356e] transition hover:border-[#17ace4] hover:text-[#17ace4]"
                      aria-label={`${EXECUTIVE_LEAD.name} LinkedIn`}
                    >
                      <Linkedin size={15} />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#15356e]">
                  {EXECUTIVE_LEAD.name}
                </h3>
                <span className="mt-3 block h-0.5 w-12 bg-[#17ace4]" />

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  {EXECUTIVE_LEAD.bio}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(EXECUTIVE_LEAD)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#15356e] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#17ace4] cursor-pointer"
                  >
                    <span>Read Full Bio</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Executive Team Grid */}
          <div className="grid gap-7 md:grid-cols-3">
            {EXECUTIVE_TEAM.map((leader) => (
              <div
                key={leader.name}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-xl"
              >
                <div className="relative aspect-[9/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#17ace4]">
                    {leader.role}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#15356e]">
                    {leader.name}
                  </h3>
                  <span className="mt-3 block h-0.5 w-10 bg-[#dbe9f3] transition-colors group-hover:bg-[#17ace4]" />
                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {leader.bio}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedLeader(leader)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1c4584] transition hover:text-[#17ace4] cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowUpRight size={14} />
                    </button>
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#17ace4] hover:text-[#17ace4]"
                        aria-label={`${leader.name} LinkedIn`}
                      >
                        <Linkedin size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Collaborators */}
      <section className="bg-[#f8fafc] py-20 border-b border-slate-100">
        <div className="eu-container space-y-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              AI &amp; Innovation Ecosystem
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Strategic Collaborators
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Partnering with world-class leaders to deliver manufacturing excellence and
              accelerate digital transformation across industries.
            </p>
          </div>

          <div className="space-y-6">
            {STRATEGIC_COLLABORATORS.map((collab) => (
              <div
                key={collab.name}
                className="overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-[0_12px_36px_rgba(21,53,110,0.06)]"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-white lg:aspect-auto lg:min-h-[430px] lg:h-full lg:col-span-3">
                    <Image
                      src={collab.image}
                      alt={collab.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-9">
                    <span className="inline-flex w-fit items-center rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1c4584]">
                      {collab.role}
                    </span>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#15356e]">
                      {collab.name}
                    </h3>
                    <span className="mt-3 block h-0.5 w-12 bg-[#17ace4]" />
                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                      {collab.bio}
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setSelectedLeader(collab)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#15356e] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#17ace4] cursor-pointer"
                      >
                        <span>Read Full Bio</span>
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="bg-white py-20">
        <div className="eu-container space-y-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Strategic Guidance
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              Advisory Board
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Our advisory board provides strategic guidance, industry insight, and long-term
              vision to support Athena&apos;s growth.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {ADVISORY_BOARD.map((advisor) => (
              <div
                key={advisor.name}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#17ace4] hover:shadow-xl sm:flex-row"
              >
                <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-slate-100 sm:aspect-auto sm:w-[235px] sm:min-h-[340px]">
                  <Image
                    src={advisor.image}
                    alt={advisor.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 235px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                  <span className="inline-flex w-fit items-center rounded-full border border-[#17ace4]/30 bg-[#f5fafd] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1c4584]">
                    {advisor.role}
                  </span>
                  <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#15356e]">
                    {advisor.name}
                  </h3>
                  <span className="mt-2.5 block h-0.5 w-10 bg-[#17ace4]" />
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {advisor.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leader Bio Modal */}
      {selectedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedLeader.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#dbe9f3] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLeader(null)}
              aria-label="Close profile"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#15356e] shadow-md transition hover:bg-[#17ace4] hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="grid sm:grid-cols-12">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 sm:aspect-auto sm:min-h-[380px] sm:h-full sm:col-span-5">
                <Image
                  src={selectedLeader.image}
                  alt={selectedLeader.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8 sm:col-span-7 flex flex-col justify-center space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#17ace4]">
                    {selectedLeader.role}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-[#15356e]">
                    {selectedLeader.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {selectedLeader.bio}
                </p>
                {selectedLeader.fullBio && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {selectedLeader.fullBio}
                  </p>
                )}
                {selectedLeader.linkedin && (
                  <a
                    href={selectedLeader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#15356e] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#17ace4]"
                  >
                    <Linkedin size={15} />
                    <span>Connect on LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
