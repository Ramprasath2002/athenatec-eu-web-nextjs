"use client";

import { useState, useEffect } from "react";
import { Cookie, Settings2, X, Check } from "lucide-react";

export default function EuControls() {
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("athena-eu-cookie-consent");
    if (!saved) {
      setShowCookieBanner(true);
    } else {
      setCookieConsent(saved);
    }

    const handleOpenPrefs = () => {
      setShowCookieBanner(true);
    };

    window.addEventListener("athena-open-cookie-prefs", handleOpenPrefs);
    return () => {
      window.removeEventListener("athena-open-cookie-prefs", handleOpenPrefs);
    };
  }, []);

  const acceptAll = () => {
    localStorage.setItem("athena-eu-cookie-consent", "all");
    setCookieConsent("all");
    setShowCookieBanner(false);
  };

  const acceptEssential = () => {
    localStorage.setItem("athena-eu-cookie-consent", "essential");
    setCookieConsent("essential");
    setShowCookieBanner(false);
  };

  if (!showCookieBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 sm:bottom-6 sm:left-6">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f4fc] text-[#0092d6]">
          <Cookie size={20} />
        </div>
        <div className="flex-1 space-y-2">
          <h3 className="text-sm font-bold text-[#15356e] dark:text-white">
            EU Cookie & Privacy Preferences
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            We use essential cookies to ensure our website functions correctly. With your consent, we also use analytical cookies to improve user experience in compliance with EU GDPR and Portuguese data protection laws.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={acceptAll}
              className="rounded-lg bg-[#15356e] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1c4584]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={acceptEssential}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Essential Only
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowCookieBanner(false)}
          className="text-slate-400 hover:text-slate-600"
          aria-label="Close banner"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
