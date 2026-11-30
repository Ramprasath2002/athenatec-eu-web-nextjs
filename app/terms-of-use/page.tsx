import type { Metadata } from "next";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for Athena Technology Solutions Europe (Athena Technology, Unipessoal, Lda.) website and European services.",
};

export default function TermsOfUsePage() {
  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="eu-container max-w-4xl space-y-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#17ace4]">
            Legal & Compliance
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#15356e] sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last Updated: January 2026 · {SITE_INFO.legalEntity} (NIPC: {SITE_INFO.nipc})
          </p>
        </div>

        <div className="prose prose-slate max-w-none space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">1. Acceptance of Terms</h2>
            <p>
              By accessing or using this website operated by {SITE_INFO.legalEntity}, you agree to be bound by these Terms of Use and all applicable European Union and Portuguese laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">2. Intellectual Property</h2>
            <p>
              All content, trademarks, logos, software descriptions, and materials published on this website are the intellectual property of {SITE_INFO.brandName} or its respective partners and are protected under applicable copyright and trademark laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">3. Professional Services & Consultations</h2>
            <p>
              Information published on this website regarding Manufacturing Execution Systems (MES), ERP integration, FabOrchestrator.AI, and cybersecurity is provided for informational and consultation purposes only. Formal professional engagements require a countersigned Statement of Work (SOW) or Master Services Agreement (MSA).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">4. Limitation of Liability</h2>
            <p>
              Athena Technology, Unipessoal, Lda. endeavors to keep all information on this website accurate and updated. However, we make no representations or warranties of any kind regarding completeness, accuracy, or suitability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#15356e]">5. Governing Law & Contact</h2>
            <p>
              These Terms of Use are governed by the laws of Portugal and applicable European Union regulations. Questions may be directed to{" "}
              <a href={`mailto:${SITE_INFO.email}`} className="text-[#17ace4] hover:underline font-semibold">
                {SITE_INFO.email}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
