"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, Send } from "lucide-react";
import type { Locale } from "@/types/domain";

export function ContactForm() {
  const t = useTranslations("contact");
  const tBooking = useTranslations("booking");
  const locale = useLocale() as Locale;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
          locale,
          website: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.message || "Please verify every required field.");
        return;
      }
      setStatus("success");
      setFeedback(
        json.backendConfigured === false
          ? `${t("successBody")} (${tBooking("backendUnconfiguredNotice")})`
          : t("successBody")
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="space-y-4 border border-[#E9B65C]/30 bg-[#243239] p-8 text-[#FAF8F3]">
        <CheckCircle2 className="h-8 w-8 text-[#E9B65C]" />
        <h2 className="font-display text-2xl font-bold uppercase">{t("successTitle")}</h2>
        <p className="text-sm leading-relaxed text-[#BAC9D1]">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-bold tracking-[0.16em] text-[#E9B65C] uppercase underline underline-offset-4 hover:text-[#FAF8F3]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-[#FAF8F3]/15 bg-[#243239] p-7 text-[#FAF8F3] sm:p-9"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
            {tBooking("fullName")} *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
            {tBooking("email")} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
            {tBooking("phone")}
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
            {t("subject")} *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
          {t("message")} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-xs font-medium text-[#F69166]">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-7 py-4 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3] disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{status === "loading" ? t("sending") : t("send")}</span>
      </button>
    </form>
  );
}
