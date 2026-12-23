"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { COMPANY } from "@/data/company";

interface EnquiryFormProps {
  selectedRequirement?: string;
}

const REQUIREMENT_OPTIONS = [
  "TDC Duct / Rectangular Ducting",
  "Round Duct",
  "Capsule Duct",
  "Aluminium / SS / MS-CRCA Duct",
  "Dampers / Fire Dampers",
  "Diffusers / Louvers / Grilles",
  "Commercial Kitchen Hood",
  "Custom HVAC Fabrication",
  "On-Site Fabrication & Installation",
  "General Project Quotation",
];

export function EnquiryForm({ selectedRequirement }: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requirement, setRequirement] = useState(REQUIREMENT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [alsoOpenWhatsApp, setAlsoOpenWhatsApp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "fallback" | "error";
    text?: string;
  }>({ type: "idle" });

  useEffect(() => {
    if (selectedRequirement) {
      setRequirement(selectedRequirement);
    }
  }, [selectedRequirement]);

  const buildWhatsAppUrl = () => {
    const lines = [
      `*New HVAC Enquiry — SMR DuctoCraft*`,
      `Name: ${name.trim() || "-"}`,
      `Company: ${company.trim() || "-"}`,
      `Phone: ${phone.trim() || "-"}`,
      `Email: ${email.trim() || "-"}`,
      `Requirement: ${requirement}`,
      message.trim() ? `Details: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${COMPANY.formWhatsapp.number}?text=${encodeURIComponent(lines)}`;
  };

  const buildMailtoUrl = () => {
    const subject = `HVAC Enquiry: ${requirement} — ${name.trim() || "Website Visitor"}`;
    const body = [
      `Name: ${name.trim()}`,
      `Company: ${company.trim() || "-"}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Requirement: ${requirement}`,
      "",
      message.trim(),
    ].join("\n");

    return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const validateForm = (): string | null => {
    if (name.trim().length < 2) return "Please enter your full name.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) return "Please enter a valid 10-digit phone or WhatsApp number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (message.trim().length < 8) {
      return "Please add a brief description of your requirement.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: "error", text: validationError });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle" });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: email.trim(),
          requirement,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Please check the required fields and try again.",
        });
        return;
      }

      if (alsoOpenWhatsApp) {
        window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
      }

      if (data.mode === "whatsapp-fallback") {
        setStatus({
          type: "fallback",
          text: "Your enquiry is formatted and ready. Tap WhatsApp (+91 96642 67860) or Email App below to send it immediately.",
        });
      } else {
        setStatus({
          type: "success",
          text: "Thank you. Your enquiry has been emailed to our team—you can also send a copy on WhatsApp (+91 96642 67860).",
        });
        setName("");
        setCompany("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting. Please send directly via WhatsApp (+91 96642 67860) below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const allRequirements =
    selectedRequirement && !REQUIREMENT_OPTIONS.includes(selectedRequirement)
      ? [selectedRequirement, ...REQUIREMENT_OPTIONS]
      : REQUIREMENT_OPTIONS;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-gold/35 bg-charcoal-elevated p-6 shadow-2xl sm:p-8"
      noValidate
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            Request a Quotation
          </h3>
          <p className="mt-1 text-sm text-neutral-400">
            Submit your requirement by email or dispatch directly to WhatsApp ({COMPANY.formWhatsapp.display}).
          </p>
        </div>
        <span className="rounded-sm border border-gold/30 bg-charcoal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
          Fast Response
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
          >
            Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-sm border border-charcoal-border bg-charcoal px-3.5 py-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
          >
            Company
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organisation / firm name"
            className="mt-1.5 w-full rounded-sm border border-charcoal-border bg-charcoal px-3.5 py-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
          >
            Phone <span className="text-brand-orange">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-sm border border-charcoal-border bg-charcoal px-3.5 py-3 text-sm text-white placeholder:text-neutral-500 tabular-nums transition-colors focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
          >
            Email <span className="text-brand-orange">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-sm border border-charcoal-border bg-charcoal px-3.5 py-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-requirement"
          className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
        >
          Requirement <span className="text-brand-orange">*</span>
        </label>
        <select
          id="enquiry-requirement"
          name="requirement"
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-charcoal-border bg-charcoal px-3.5 py-3 text-sm text-white transition-colors focus:border-brand-blue focus:outline-none"
        >
          {allRequirements.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
        >
          Message <span className="text-brand-orange">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Project location, ducting scope, or BOQ details..."
          className="mt-1.5 w-full rounded-sm border border-charcoal-border bg-charcoal px-3.5 py-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-brand-blue focus:outline-none"
        />
      </div>

      <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs text-neutral-300 select-none">
        <input
          type="checkbox"
          checked={alsoOpenWhatsApp}
          onChange={(e) => setAlsoOpenWhatsApp(e.target.checked)}
          className="h-4 w-4 rounded-sm border-charcoal-border bg-charcoal accent-brand-orange"
        />
        <span>Also open WhatsApp ({COMPANY.formWhatsapp.display}) after submitting</span>
      </label>

      {status.type !== "idle" && status.text ? (
        <div
          role="status"
          className={`mt-4 flex flex-col gap-3 rounded-sm border p-4 text-sm ${
            status.type === "error"
              ? "border-red-500/40 bg-red-500/10 text-red-200"
              : "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {status.type === "error" ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{status.text}</span>
          </div>

          {status.type === "fallback" ? (
            <div className="flex flex-wrap gap-2.5 pl-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-500 px-3.5 py-2 text-xs font-bold text-charcoal hover:bg-emerald-400"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={buildMailtoUrl()}
                className="inline-flex items-center gap-1.5 rounded-sm border border-gold/40 px-3.5 py-2 text-xs font-semibold text-gold hover:bg-gold/10"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Email App</span>
              </a>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-brand-orange px-5 py-3.5 text-sm font-bold text-charcoal transition-colors hover:bg-brand-orange-hover disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Email Enquiry</span>
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-emerald-500/50 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp ({COMPANY.formWhatsapp.display})</span>
        </a>
      </div>
    </form>
  );
}
