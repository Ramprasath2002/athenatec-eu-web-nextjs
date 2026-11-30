"use client";

import { useState } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";

export default function PortugalContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: "Critical Manufacturing MES",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.message || "Failed to submit request. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error occurred. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle2 size={28} />
        </div>
        <h3 className="text-xl font-bold text-emerald-900">Message Received</h3>
        <p className="mt-2 text-sm text-emerald-700 max-w-md mx-auto">
          Thank you for reaching out to Athena Technology Europe. Our Portugal engineering desk will review your inquiry and contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "error" && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Ana Silva"
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#17ace4] focus:outline-none focus:ring-1 focus:ring-[#17ace4]"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Work Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="ana.silva@company.eu"
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#17ace4] focus:outline-none focus:ring-1 focus:ring-[#17ace4]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Company / Organization *
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            value={formData.company}
            onChange={handleChange}
            placeholder="Siemens, Bosch, Philips..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#17ace4] focus:outline-none focus:ring-1 focus:ring-[#17ace4]"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+351 912 345 678"
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#17ace4] focus:outline-none focus:ring-1 focus:ring-[#17ace4]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
          Primary Service / Solution Interest
        </label>
        <select
          id="interest"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#17ace4] focus:outline-none focus:ring-1 focus:ring-[#17ace4]"
        >
          <option value="Critical Manufacturing MES">Critical Manufacturing MES</option>
          <option value="Siemens Opcenter MES & APS">Siemens Opcenter MES &amp; APS</option>
          <option value="Enterprise MES Implementation">Enterprise MES Implementation</option>
          <option value="Enterprise ERP Integration">Enterprise ERP Integration</option>
          <option value="FabOrchestrator.AI & Accelerators">FabOrchestrator.AI & Accelerators</option>
          <option value="Industrial Cybersecurity (NIS2 / ISO 27001)">Industrial Cybersecurity (NIS2 / ISO 27001)</option>
          <option value="Nearshore Support & CoE Consultation">Nearshore Support & CoE Consultation</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
          Project Details / Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Briefly describe your factory, platform requirements, and target timeline..."
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#17ace4] focus:outline-none focus:ring-1 focus:ring-[#17ace4]"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#15356e] py-3 text-sm font-semibold text-white transition hover:bg-[#1c4584] disabled:opacity-70 cursor-pointer"
        >
          {status === "submitting" ? (
            <span>Sending...</span>
          ) : (
            <>
              <span>Submit Inquiry to Portugal Desk</span>
              <Send size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
