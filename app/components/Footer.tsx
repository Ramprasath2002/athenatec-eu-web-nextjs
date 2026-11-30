"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY, SITE_INFO } from "@/lib/site";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/athena-technology-solutions",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/athenatecindia",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/athenatecofficial",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/athena_tec",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@AthenaTec",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { locale } = useLocale();
  const t = UI_COPY[locale].footer;

  const openCookiePrefs = () => {
    window.dispatchEvent(new CustomEvent("athena-open-cookie-prefs"));
  };

  return (
    <footer className="bg-[radial-gradient(circle_at_85%_12%,rgba(23,172,228,0.12),transparent_32%),linear-gradient(135deg,#1c4584_0%,#0b244c_65%,#071c3c_100%)] text-white">
      <div className="eu-container py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand, European Address, and Social Media Connects */}
          <div className="space-y-5 lg:col-span-4">
            <div className="relative h-11 w-[176px]">
              <Image
                src="/assets/logo/footer-logo.webp"
                alt="Athena Technology Solutions Europe"
                fill
                sizes="176px"
                className="object-contain object-left"
              />
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {t.tagline}
            </p>

            {/* Address placed directly before social media connects */}
            <div className="space-y-1.5 border-t border-white/10 pt-4 text-sm text-slate-300">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7dd7f7]">
                <MapPin size={13} className="shrink-0" />
                <span>{t.euHubTitle}</span>
              </p>
              <p className="font-semibold text-white">{SITE_INFO.legalEntity}</p>
              <p>
                {SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}
              </p>
              <p>{SITE_INFO.postalCity}</p>
              <p className="text-xs text-slate-400">NIPC: {SITE_INFO.nipc}</p>
            </div>

            {/* Social Media Connects */}
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-slate-200 transition hover:-translate-y-0.5 hover:border-[#17ace4] hover:bg-[#17ace4] hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.solutionsTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/critical-manufacturing-mes"
                  className="hover:text-[#17ace4] transition"
                >
                  Critical Manufacturing MES
                </Link>
              </li>
              <li>
                <Link
                  href="/siemens-opcenter-mes"
                  className="hover:text-[#17ace4] transition"
                >
                  Siemens Opcenter MES
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#mes-implementation"
                  className="hover:text-[#17ace4] transition"
                >
                  Enterprise MES
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#accelerators-ai"
                  className="hover:text-[#17ace4] transition"
                >
                  FabOrchestrator.AI
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#cyber-security"
                  className="hover:text-[#17ace4] transition"
                >
                  Cyber Security &amp; GRC
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.companyTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/about" className="hover:text-[#17ace4] transition">
                  About Athena
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[#17ace4] transition">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#17ace4] transition">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#17ace4] transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#17ace4] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Get In Touch */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="border-b border-white/10 pb-2 text-sm font-semibold uppercase tracking-wider text-white">
              Get In Touch
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Work Inquiries
                </p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-slate-200 transition hover:text-[#17ace4]"
                >
                  <Mail size={14} className="text-[#17ace4]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <a
                  href="tel:+15106870900"
                  className="mt-1 inline-flex items-center gap-2 text-slate-200 transition hover:text-[#17ace4]"
                >
                  <Phone size={14} className="text-[#17ace4]" />
                  <span>{SITE_INFO.usPhone}</span>
                </a>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#17ace4] px-5 py-2.5 text-sm font-semibold text-[#061428] shadow-md transition hover:bg-white hover:text-[#15356e]"
                >
                  <span>Get a Demo</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {t.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition">
              {t.privacy}
            </Link>
            <Link href="/terms-of-use" className="hover:text-white transition">
              {t.terms}
            </Link>
            <button
              type="button"
              onClick={openCookiePrefs}
              className="cursor-pointer hover:text-white transition"
            >
              {t.cookieSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
