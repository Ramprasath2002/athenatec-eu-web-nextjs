"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Globe, MapPin, ArrowRight } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY } from "@/lib/site";

const SOLUTIONS_MENU = [
  {
    title: "Siemens Opcenter MES",
    desc: "Alliance Partner for Opcenter Execution, Camstar & APS",
    href: "/siemens-opcenter-mes",
  },
  {
    title: "Enterprise MES Implementation",
    desc: "Discovery, validation, eDHR/eBR & shop-floor integration",
    href: "/solutions#mes-implementation",
  },
  {
    title: "Enterprise ERP & SAP Integration",
    desc: "Real-time SAP & Oracle ERP shop-floor synchronization",
    href: "/solutions#erp-integration",
  },
  {
    title: "FabOrchestrator.AI & Accelerators",
    desc: "Agentic AI orchestration & Shop Floor Mobility",
    href: "/solutions#accelerators-ai",
  },
  {
    title: "Cyber Security & NIS2 GRC",
    desc: "ISO 27001, VAPT, vCISO & OT/IT resilience",
    href: "/solutions#cyber-security",
  },
  {
    title: "Managed Services (EU Nearshore)",
    desc: "24/7 support & engineering from Maia, Porto",
    href: "/solutions#managed-services",
  },
];

const INDUSTRIES_MENU = [
  { title: "Semiconductor & Photonics", href: "/industries#semiconductor" },
  { title: "Medical Devices & Life Sciences", href: "/industries#medical-devices" },
  { title: "Electronics & High-Tech", href: "/industries#electronics" },
  { title: "Clean Energy, Battery & Solar", href: "/industries#clean-energy" },
  { title: "Discrete & Industrial", href: "/industries#discrete" },
];

export default function Header() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const t = UI_COPY[locale];

  const [pastHero, setPastHero] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"solutions" | "industries" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<"solutions" | "industries" | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSubmenu(null);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.querySelector("main section:first-of-type");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom <= 88);
      } else {
        setPastHero(window.scrollY > 360);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      ref={headerRef}
      className={[
        "fixed inset-x-0 z-50 transition-all duration-300",
        pastHero ? "top-2 px-3 sm:px-6" : "top-3 sm:top-4 px-3 sm:px-8",
      ].join(" ")}
    >
      {/* Floating architectural navigation bar: transparent over hero, solid dark once past hero */}
      <div
        className={[
          "mx-auto flex h-[58px] sm:h-[64px] max-w-[1340px] items-center justify-between rounded-2xl border px-3.5 sm:px-6 transition-all duration-300",
          pastHero || mobileOpen
            ? "border-white/15 bg-[#081225]/95 shadow-[0_14px_40px_rgba(7,18,40,0.38)] backdrop-blur-xl"
            : "border-white/12 bg-transparent shadow-none backdrop-blur-[2px]",
        ].join(" ")}
      >
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17ace4] rounded-lg"
          onClick={() => {
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
        >
          <div className="relative h-8 sm:h-9 w-[132px] sm:w-[158px]">
            <Image
              src="/assets/logo/footer-logo.webp"
              alt="Athena Technology Solutions Europe"
              fill
              sizes="160px"
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Center Navigation (Desktop) */}
        <nav
          aria-label="Primary European Navigation"
          className="hidden lg:flex items-center gap-1 text-[13.5px] font-medium text-slate-200"
        >
          <Link
            href="/"
            className={[
              "rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
              isActive("/")
                ? "bg-white/12 text-white font-semibold"
                : "hover:bg-white/8 hover:text-white",
            ].join(" ")}
          >
            {t.nav.home}
          </Link>

          <Link
            href="/about"
            className={[
              "rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
              isActive("/about")
                ? "bg-white/12 text-white font-semibold"
                : "hover:bg-white/8 hover:text-white",
            ].join(" ")}
          >
            {t.nav.about}
          </Link>

          {/* Solutions & Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("solutions")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/solutions"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "solutions"}
              className={[
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
                isActive("/solutions")
                  ? "bg-white/12 text-white font-semibold"
                  : "hover:bg-white/8 hover:text-white",
              ].join(" ")}
            >
              <span>{t.nav.solutions}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  openDropdown === "solutions" ? "rotate-180 text-[#17ace4]" : "opacity-75"
                }`}
              />
            </Link>

            {openDropdown === "solutions" && (
              <div className="absolute left-0 top-full pt-2 w-[480px]">
                <div className="rounded-2xl border border-white/12 bg-[#0a162c]/98 p-3 shadow-2xl backdrop-blur-xl">
                  <div className="grid grid-cols-1 gap-1">
                    {SOLUTIONS_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition hover:bg-white/8"
                      >
                        <div>
                          <div className="text-[13.5px] font-semibold text-white group-hover:text-[#17ace4] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-400">{item.desc}</div>
                        </div>
                        <ArrowRight
                          size={14}
                          className="text-slate-500 opacity-0 transition group-hover:translate-x-0.5 group-hover:text-[#17ace4] group-hover:opacity-100"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Industry Expertise Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("industries")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/industries"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "industries"}
              className={[
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
                isActive("/industries")
                  ? "bg-white/12 text-white font-semibold"
                  : "hover:bg-white/8 hover:text-white",
              ].join(" ")}
            >
              <span>{t.nav.industries}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  openDropdown === "industries" ? "rotate-180 text-[#17ace4]" : "opacity-75"
                }`}
              />
            </Link>

            {openDropdown === "industries" && (
              <div className="absolute left-0 top-full pt-2 w-[320px]">
                <div className="rounded-2xl border border-white/12 bg-[#0a162c]/98 p-2.5 shadow-2xl backdrop-blur-xl">
                  {INDUSTRIES_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-slate-200 transition hover:bg-white/8 hover:text-[#17ace4]"
                    >
                      <span>{item.title}</span>
                      <ArrowRight size={13} className="opacity-60" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/insights"
            className={[
              "rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
              isActive("/insights")
                ? "bg-white/12 text-white font-semibold"
                : "hover:bg-white/8 hover:text-white",
            ].join(" ")}
          >
            {t.nav.insights}
          </Link>

          <Link
            href="/careers"
            className={[
              "rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
              isActive("/careers")
                ? "bg-white/12 text-white font-semibold"
                : "hover:bg-white/8 hover:text-white",
            ].join(" ")}
          >
            {t.nav.careers}
          </Link>
        </nav>

        {/* Right Utility Cluster (Desktop) */}
        <div className="hidden lg:flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center rounded-lg border border-white/12 bg-white/5 p-0.5 text-xs"
          >
            <Globe size={13} className="ml-2 mr-1 text-[#17ace4]" aria-hidden />
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={[
                "rounded-md px-2 py-1 font-semibold transition",
                locale === "en" ? "bg-[#1c4584] text-white" : "text-slate-300 hover:text-white",
              ].join(" ")}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("pt")}
              className={[
                "rounded-md px-2 py-1 font-semibold transition",
                locale === "pt" ? "bg-[#1c4584] text-white" : "text-slate-300 hover:text-white",
              ].join(" ")}
            >
              PT
            </button>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#17ace4] px-4 py-2 text-[13px] font-semibold text-[#061428] transition hover:bg-[#1c4584] hover:text-white"
          >
            <span>{t.nav.contact}</span>
          </Link>
        </div>

        {/* Animated Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/8 text-white lg:hidden transition hover:bg-white/15 cursor-pointer"
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ease-out ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-white transition-all duration-200 ${
              mobileOpen ? "opacity-0 scale-x-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ease-out ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Animated Mobile Drawer with Expandable Submenu Dropdowns */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -10, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center" }}
            className="mx-auto mt-2 max-h-[calc(100svh-84px)] max-w-[1340px] overflow-y-auto rounded-2xl border border-white/15 bg-[#081225]/98 p-4 text-slate-100 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin size={13} className="text-[#17ace4]" /> {t.nav.region}
              </span>
              <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`rounded-md px-2.5 py-1 font-semibold transition ${
                    locale === "en" ? "bg-[#1c4584] text-white" : "text-slate-300"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("pt")}
                  className={`rounded-md px-2.5 py-1 font-semibold transition ${
                    locale === "pt" ? "bg-[#1c4584] text-white" : "text-slate-300"
                  }`}
                >
                  PT
                </button>
              </div>
            </div>

            <nav className="flex flex-col gap-1 text-[15px] font-medium">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={[
                  "rounded-xl px-3.5 py-2.5 transition",
                  isActive("/")
                    ? "bg-white/12 text-white font-semibold"
                    : "text-slate-200 hover:bg-white/8",
                ].join(" ")}
              >
                {t.nav.home}
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={[
                  "rounded-xl px-3.5 py-2.5 transition",
                  isActive("/about")
                    ? "bg-white/12 text-white font-semibold"
                    : "text-slate-200 hover:bg-white/8",
                ].join(" ")}
              >
                {t.nav.about}
              </Link>

              {/* Solutions & Services Accordion Dropdown */}
              <div className="rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu((prev) => (prev === "solutions" ? null : "solutions"))
                  }
                  aria-expanded={mobileSubmenu === "solutions"}
                  className={[
                    "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition cursor-pointer",
                    isActive("/solutions") || mobileSubmenu === "solutions"
                      ? "bg-white/12 text-white font-semibold"
                      : "text-slate-200 hover:bg-white/8",
                  ].join(" ")}
                >
                  <span>{t.nav.solutions}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      mobileSubmenu === "solutions" ? "rotate-180 text-[#17ace4]" : "opacity-75"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileSubmenu === "solutions" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-[#17ace4]/30 pl-3 pb-2">
                        <Link
                          href="/solutions"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-xs font-semibold text-[#7dd7f7] transition hover:bg-white/8"
                        >
                          All Solutions &amp; Services
                        </Link>
                        {SOLUTIONS_MENU.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industry Expertise Accordion Dropdown */}
              <div className="rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu((prev) => (prev === "industries" ? null : "industries"))
                  }
                  aria-expanded={mobileSubmenu === "industries"}
                  className={[
                    "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition cursor-pointer",
                    isActive("/industries") || mobileSubmenu === "industries"
                      ? "bg-white/12 text-white font-semibold"
                      : "text-slate-200 hover:bg-white/8",
                  ].join(" ")}
                >
                  <span>{t.nav.industries}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      mobileSubmenu === "industries" ? "rotate-180 text-[#17ace4]" : "opacity-75"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileSubmenu === "industries" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-[#17ace4]/30 pl-3 pb-2">
                        <Link
                          href="/industries"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-xs font-semibold text-[#7dd7f7] transition hover:bg-white/8"
                        >
                          All Industries
                        </Link>
                        {INDUSTRIES_MENU.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/insights"
                onClick={() => setMobileOpen(false)}
                className={[
                  "rounded-xl px-3.5 py-2.5 transition",
                  isActive("/insights")
                    ? "bg-white/12 text-white font-semibold"
                    : "text-slate-200 hover:bg-white/8",
                ].join(" ")}
              >
                {t.nav.insights}
              </Link>

              <Link
                href="/careers"
                onClick={() => setMobileOpen(false)}
                className={[
                  "rounded-xl px-3.5 py-2.5 transition",
                  isActive("/careers")
                    ? "bg-white/12 text-white font-semibold"
                    : "text-slate-200 hover:bg-white/8",
                ].join(" ")}
              >
                {t.nav.careers}
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#17ace4] py-3 text-sm font-semibold text-[#061428] transition hover:bg-white"
              >
                <span>{t.nav.contact}</span>
                <ArrowRight size={15} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
