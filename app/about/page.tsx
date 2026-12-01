import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe2,
  MapPin,
  ShieldCheck,
  Users2,
  Linkedin,
} from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import AboutWhatWeDo from "../components/AboutWhatWeDo";
import LeadershipShowcase from "../components/LeadershipShowcase";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Athena",
  description:
    "Learn about Athena Technology Solutions Europe (Athena Technology, Unipessoal, Lda. in Maia, Porto), our ISO 9001 manufacturing heritage since 2011, and our leadership.",
};

const milestones = [
  {
    year: "2011",
    title: "Founded in Fremont, California",
    desc: "Established to deliver deep manufacturing execution and enterprise integration engineering for high-tech manufacturers.",
  },
  {
    year: "2017",
    title: "ISO 9001 Quality Certification",
    desc: "Achieved ISO 9001 certification, formalizing rigorous quality management and continuous improvement across delivery.",
  },
  {
    year: "2020+",
    title: "Global Delivery & Critical Manufacturing CoE",
    desc: "Scaled beyond 200+ specialists with dedicated Centers of Excellence for Critical Manufacturing MES, ERP, and cybersecurity.",
  },
  {
    year: "2026",
    title: "European Hub Opened in Maia, Porto",
    desc: "Incorporated Athena Technology, Unipessoal, Lda. in Portugal to deliver nearshore EU manufacturing transformation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SubpageHero
        eyebrow="About Athena · European Union"
        title="Global Manufacturing Expertise, Anchored in Portugal"
        description="Founded in 2011 and now operating across Europe through Athena Technology, Unipessoal, Lda. in Maia, Porto—combining boutique engineering agility with enterprise-scale MES and AI execution."
        image="/assets/images/about-hero.jpg"
        ctaLabel="Connect with Portugal Hub"
        ctaHref="/contact"
      />

      {/* Overview Section */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="eu-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Who We Are
            </span>
            <h2 className="text-3xl font-bold leading-tight text-[#15356e] sm:text-4xl">
              Your Trusted European Partner for Connected Factory Execution
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Athena Technology Solutions provides end-to-end digital transformation for high-tech,
              medical device, semiconductor, and industrial manufacturers. From our Portuguese hub in
              Maia, Porto (
              <strong className="text-[#15356e]">{SITE_INFO.legalEntity}</strong>
              ), we blend deep domain manufacturing expertise with European regulatory compliance,
              including ISO 9001, GDPR, and EU NIS2 readiness.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-slate-100 bg-[#f5fafd] p-4">
                <p className="text-2xl font-bold text-[#15356e]">200+</p>
                <p className="text-xs text-slate-500 font-medium">Certified Engineers Globally</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-[#f5fafd] p-4">
                <p className="text-2xl font-bold text-[#15356e]">ISO 9001</p>
                <p className="text-xs text-slate-500 font-medium">Certified Quality Process</p>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] overflow-hidden rounded-2xl border border-slate-200/80 shadow-md lg:col-span-6">
            <Image
              src="/assets/images/Porto-River-Digital-Panorama.webp"
              alt="Athena Technology European Hub Maia Porto"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What We Do - Comprehensive Solutions & Tailored Services */}
      <AboutWhatWeDo />

      {/* Milestones Timeline */}
      <section className="bg-[#f8fafc] py-20 border-b border-slate-100">
        <div className="eu-container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
              Our Journey
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#15356e] sm:text-4xl">
              15+ Years of Proven Manufacturing Heritage
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-[#17ace4]"
              >
                <span className="text-2xl font-extrabold text-[#17ace4]">{m.year}</span>
                <h3 className="mt-3 text-lg font-bold text-[#15356e]">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Team, Strategic Collaborators & Advisory Board */}
      <LeadershipShowcase />
    </>
  );
}
