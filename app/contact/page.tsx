import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Clock, ExternalLink } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import PortugalContactForm from "../components/PortugalContactForm";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Portugal",
  description:
    "Contact Athena Technology, Unipessoal, Lda. in Moreira, Maia, Porto, Portugal. Direct contact for European MES and smart manufacturing consultations.",
};

export default function ContactPage() {
  return (
    <>
      <SubpageHero
        eyebrow="European Hub · Contact Desk"
        title="Connect with Our European Manufacturing Desk"
        description="Headquartered in Maia, Porto, Portugal—our team supports enterprise manufacturers across the EU with architecture, implementation, upgrades, and 24/7 hypercare."
        image="/assets/images/contact-hero.jpg"
        ctaLabel="Send an Inquiry"
        ctaHref="#inquiry-form"
      />

      <section id="inquiry-form" className="bg-white py-16">
        <div className="eu-container grid gap-12 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
                Portugal Hub
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#15356e] sm:text-3xl">
                Athena Technology, Unipessoal, Lda.
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Our European legal entity and delivery center in Maia, Porto serves customers across Portugal, Germany, France, the Nordics, and broader Europe.
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-slate-200/90 bg-[#f8fafc] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f4fc] text-[#0092d6]">
                  <MapPin size={20} />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-[#15356e]">European Legal Address</p>
                  <p className="text-slate-600 mt-0.5">{SITE_INFO.addressLine1}</p>
                  <p className="text-slate-600">{SITE_INFO.addressLine2}</p>
                  <p className="text-slate-600">{SITE_INFO.postalCity}</p>
                  <a
                    href={SITE_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#17ace4] hover:underline"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f4fc] text-[#0092d6]">
                  <Mail size={20} />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-[#15356e]">Email Inquiries</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-[#17ace4] hover:underline font-medium"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f4fc] text-[#0092d6]">
                  <ShieldCheck size={20} />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-[#15356e]">Entity Registration & Compliance</p>
                  <p className="text-slate-600">NIPC / Tax ID: {SITE_INFO.nipc}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    ISO 9001 Certified · GDPR Compliant · EU NIS2 Security Aligned
                  </p>
                </div>
              </div>
            </div>

            {/* US Global HQ */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 text-xs text-slate-600">
              <p className="font-bold text-[#15356e]">Global Headquarters (USA):</p>
              <p className="mt-1">{SITE_INFO.usHq}</p>
              <p className="mt-0.5">Phone: {SITE_INFO.usPhone}</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm lg:col-span-7">
            <h3 className="text-xl font-bold text-[#15356e] mb-2">
              Request an Architectural or MES Consultation
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Complete the form below and an Athena manufacturing specialist will reach out within one business day.
            </p>
            <PortugalContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
