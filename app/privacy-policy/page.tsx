import type { Metadata } from "next";
import Link from "next/link";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Athena Technology Solutions Europe GDPR and Data Protection Policy. Athena Technology, Unipessoal, Lda. in Maia, Porto, Portugal.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="eu-container max-w-4xl space-y-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
            Legal & Compliance
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#15356e] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last Updated: January 2026 · Compliant with EU Regulation 2016/679 (GDPR) and Portuguese Law No. 58/2019
          </p>
        </div>

        <div className="prose prose-slate max-w-none space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">1. Data Controller Information</h2>
            <p>
              The data controller responsible for personal data processed through this website is:
            </p>
            <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-xs space-y-1 text-slate-600">
              <p className="font-bold text-[#15356e]">{SITE_INFO.legalEntity}</p>
              <p>NIPC / Corporate Tax ID: {SITE_INFO.nipc}</p>
              <p>Address: {SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}, {SITE_INFO.postalCity}</p>
              <p>Privacy Email: {SITE_INFO.privacyEmail}</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">2. Personal Data We Collect</h2>
            <p>
              We collect and process personal data strictly necessary to fulfill our business and communication purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact inquiries: name, email address, company name, telephone number, and message content.</li>
              <li>Job applications: CVs, resumes, professional history, and contact details submitted via careers.</li>
              <li>Technical usage data: IP addresses, browser types, and cookie preferences for website security and optimization.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">3. Legal Basis for Processing</h2>
            <p>
              Processing is carried out in full compliance with Article 6 of the GDPR:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Legitimate Interests:</strong> Responding to commercial inquiries and securing our IT infrastructure.</li>
              <li><strong>Consent:</strong> Utilization of non-essential analytical cookies.</li>
              <li><strong>Pre-contractual Steps:</strong> Reviewing candidate profiles and preparing service agreements.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">4. Your Rights Under GDPR</h2>
            <p>
              Under European data protection law, you hold comprehensive rights regarding your personal data:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Right of access (Article 15 GDPR)</li>
              <li>Right to rectification (Article 16 GDPR)</li>
              <li>Right to erasure / &quot;Right to be forgotten&quot; (Article 17 GDPR)</li>
              <li>Right to restriction of processing (Article 18 GDPR)</li>
              <li>Right to data portability (Article 20 GDPR)</li>
              <li>Right to object to processing (Article 21 GDPR)</li>
            </ul>
            <p>
              To exercise any of these rights, contact our Data Protection desk at{" "}
              <a href={`mailto:${SITE_INFO.privacyEmail}`} className="text-[#17ace4] hover:underline font-semibold">
                {SITE_INFO.privacyEmail}
              </a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">5. Supervisory Authority</h2>
            <p>
              You have the right to lodge a complaint with the Portuguese Data Protection Authority (Comissão Nacional de Proteção de Dados - CNPD) at{" "}
              <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer" className="text-[#17ace4] hover:underline">
                www.cnpd.pt
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
