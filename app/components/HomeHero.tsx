"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Pause,
  Play,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Building2,
  UsersRound,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { UI_COPY } from "@/lib/site";

const HERO_METRICS = {
  en: [
    {
      label: "FOUNDED",
      value: "2011",
      detail: "15+ years of MES & factory integration",
      icon: Building2,
      isPrimary: true,
    },
    {
      label: "GLOBAL & EU TEAM",
      value: "200+",
      detail: "Certified architects, developers & consultants",
      icon: UsersRound,
      isPrimary: false,
    },
    {
      label: "Global HQ",
      value: "USA",
      detail: "Athena Technology solutions inc",
      icon: MapPin,
      isPrimary: false,
    },
    {
      label: "STANDARDS & TRUST",
      value: "ISO 9001",
      detail: "GDPR & EU NIS2 security readiness",
      icon: ShieldCheck,
      isPrimary: false,
    },
  ],
  pt: [
    {
      label: "FUNDAÇÃO",
      value: "2011",
      detail: "15+ anos de integração MES e fábricas digitais",
      icon: Building2,
      isPrimary: true,
    },
    {
      label: "EQUIPA GLOBAL E UE",
      value: "200+",
      detail: "Arquitetos, programadores e consultores certificados",
      icon: UsersRound,
      isPrimary: false,
    },
    {
      label: "HUB EUROPEU",
      value: "Porto, PT",
      detail: "Athena Technology, Unipessoal, Lda.",
      icon: MapPin,
      isPrimary: false,
    },
    {
      label: "NORMAS E CONFIANÇA",
      value: "ISO 9001",
      detail: "Prontidão de cibersegurança GDPR e EU NIS2",
      icon: ShieldCheck,
      isPrimary: false,
    },
  ],
};

const TOTAL_SLIDES = 2;

export default function HomeHero() {
  const { locale } = useLocale();
  const t = UI_COPY[locale].hero;
  const metrics = HERO_METRICS[locale] || HERO_METRICS.en;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused, activeSlide]);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const goToPrev = () => {
    setActiveSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  };

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  };

  return (
    <section
      aria-label="Hero showcase"
      className="bg-[#060d1b] p-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative mx-auto min-h-[600px] sm:min-h-[640px] lg:h-[calc(100svh-16px)] lg:min-h-[620px] lg:max-h-[760px] max-w-[1500px] overflow-hidden rounded-[22px] border border-white/10 bg-[#081225]">
        {/* Slide 0 Background Media Layer */}
        <div
          aria-hidden={activeSlide !== 0}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            activeSlide === 0 ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src="/assets/images/Porto-River-Digital-Panorama.webp"
            alt="Athena Technology Solutions European Hub in Porto, Portugal"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-95"
          />
{/* 
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/images/Porto-River-Digital-Panorama.webp"
            className="absolute inset-0 h-full w-full object-cover opacity-70 mix-blend-screen"
          >
            <source src="/assets/videos/MES-vid.mp4" type="video/mp4" />
          </video> */}

          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,14,32,0.92)_0%,rgba(6,14,32,0.80)_32%,rgba(6,14,32,0.48)_56%,rgba(6,14,32,0.10)_82%,transparent_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_48%,rgba(6,14,32,0.62)_0%,rgba(6,14,32,0.28)_46%,transparent_76%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,14,32,0.34)_0%,transparent_26%,transparent_68%,rgba(6,14,32,0.65)_100%)]"
          />
        </div>

        {/* Slide 1 Background Media Layer (About Us) */}
        <div
          aria-hidden={activeSlide !== 1}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            activeSlide === 1 ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src="/assets/images/aboutus.webp"
            alt="Athena Industry 4.0 Enterprise Manufacturing Solutions"
            fill
            sizes="100vw"
            className="object-cover object-right lg:object-center"
          />

          {/* Blended dark shadow on left text side while keeping right visual vivid */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,12,30,0.92)_0%,rgba(5,16,40,0.78)_34%,rgba(6,20,48,0.40)_56%,rgba(6,20,48,0.06)_84%,transparent_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,12,30,0.30)_0%,transparent_26%,transparent_66%,rgba(6,14,32,0.62)_100%)]"
          />
        </div>

        {/* Prev / Next Slider Arrows */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous hero slide"
          className="absolute left-3 sm:left-5 top-[34%] sm:top-[36%] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#081225]/65 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#1c4584]"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next hero slide"
          className="absolute right-3 sm:right-5 top-[34%] sm:top-[36%] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#081225]/65 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#1c4584]"
        >
          <ChevronRight size={18} />
        </button>

        {/* Hero Content & Metrics Container */}
        <div className="relative z-10 flex min-h-[600px] sm:min-h-[640px] lg:h-full flex-col justify-between">
          {/* Main Hero Header & CTAs */}
          <div className="eu-container w-full pt-24 sm:pt-28 lg:pt-32 pb-2 sm:pb-3 px-12 sm:px-14 lg:px-6">
            <div className="relative min-h-[215px] sm:min-h-[300px] flex items-center">
              {/* Slide 0 Content */}
              <div
                aria-hidden={activeSlide !== 0}
                className={`max-w-2xl space-y-4 sm:space-y-5 transition-all duration-500 ${
                  activeSlide === 0
                    ? "opacity-100 translate-y-0 relative z-10"
                    : "opacity-0 translate-y-3 pointer-events-none absolute inset-0"
                }`}
              >
                <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(4,10,26,0.65)] sm:text-5xl lg:text-[54px]">
                  {t.titleLine1}
                  <br />
                  <span className="text-[#38bdf8]">{t.titleLine2}</span>
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-slate-100 drop-shadow-[0_1px_8px_rgba(4,10,26,0.75)] sm:text-base lg:text-[17px]">
                  {t.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/solutions"
                    tabIndex={activeSlide === 0 ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0b1930] shadow-lg transition duration-200 hover:bg-[#17ace4] hover:text-white"
                  >
                    <span>{t.primaryCta}</span>
                    <ChevronsRight size={16} />
                  </Link>

                  <Link
                    href="/contact"
                    tabIndex={activeSlide === 0 ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/8 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#17ace4] hover:bg-white/15"
                  >
                    <span>{t.secondaryCta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Slide 1 Content (About Us) */}
              <div
                aria-hidden={activeSlide !== 1}
                className={`max-w-2xl space-y-4 sm:space-y-5 transition-all duration-500 ${
                  activeSlide === 1
                    ? "opacity-100 translate-y-0 relative z-10"
                    : "opacity-0 translate-y-3 pointer-events-none absolute inset-0"
                }`}
              >
                <h2 className="text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                  {t.aboutSlideTitle}
                </h2>

                <p className="max-w-xl text-sm leading-relaxed text-slate-100 sm:text-base lg:text-[17px]">
                  {t.aboutSlideSubtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href="/about"
                    tabIndex={activeSlide === 1 ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#17ace4_0%,#1c4584_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(23,172,228,0.35)] transition duration-200 hover:brightness-110"
                  >
                    <span>{t.aboutSlideCta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide Dot / Pill Indicators */}
            <div className="mt-2 flex items-center justify-center gap-2.5">
              {[0, 1].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to hero slide ${idx + 1}`}
                  aria-current={activeSlide === idx ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx
                      ? "w-8 bg-white shadow-sm"
                      : "w-2 bg-white/40 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Hero Bottom Metric Cards */}
          <div className="eu-container w-full pb-4 sm:pb-5 pt-1">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {metrics.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.label}
                    className={`group relative rounded-2xl bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      m.isPrimary
                        ? "border border-[#7dd7f7] shadow-[0_4px_20px_rgba(23,172,228,0.12)]"
                        : "border border-slate-200/90 hover:border-[#7dd7f7]"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition duration-300 ${
                        m.isPrimary
                          ? "bg-[#00a3e0] text-white shadow-sm"
                          : "bg-[#e6f4fc] text-[#0092d6] group-hover:bg-[#00a3e0] group-hover:text-white"
                      }`}
                    >
                      <Icon size={19} className="stroke-[2.2]" />
                    </div>
                    <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-2xl sm:text-[26px] font-extrabold text-[#15356e] tracking-tight">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 font-medium leading-snug">
                      {m.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Video Play/Pause Toggle (visible on Slide 0) */}
        {activeSlide === 0 && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? t.pauseVideo : t.playVideo}
            title={isPlaying ? t.pauseVideo : t.playVideo}
            className="absolute right-5 top-24 sm:right-8 sm:top-28 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#081225]/70 text-white backdrop-blur-md transition hover:border-[#17ace4] hover:bg-[#1c4584]"
          >
            {isPlaying ? <Pause size={17} /> : <Play size={17} className="ml-0.5" />}
          </button>
        )}
      </div>
    </section>
  );
}
