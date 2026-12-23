"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { isPrelaunch } from "@/config/site";
import { OuazziStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept B — EARLY ACCESS CTA (Midnight Elevated #243239)
 * Centered Starlight Gold star, YOUR NEXT ADVENTURE STARTS HERE., inline Midnight Blue inputs + Gold JOIN CTA.
 */
export function FinalCtaSection() {
  const t = useTranslations("finalCta");
  const tNews = useTranslations("newsletter");
  const locale = useLocale() as Locale;
  const prelaunch = isPrelaunch();

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setStatus("error");
      setFeedback(tNews("errorConsent"));
      return;
    }
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: firstName,
          email,
          locale,
          source: "early-access-cta",
          consentGranted: true,
          website: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.message || "Please enter a valid email address.");
        return;
      }
      setStatus("success");
      setFeedback(tNews("success"));
      setFirstName("");
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <section
      id="early-access"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-[#FAF8F3]/10 bg-[#243239] py-28 text-center text-[#FAF8F3] sm:py-36"
    >
      {/* Subtle Starlight Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/cta-night-atlantic.webp"
          alt="Star-filled Atlantic midnight sky over Taghazout"
          width={1344}
          height={756}
          className="h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#243239]/85 via-[#243239]/75 to-[#243239]"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 sm:px-8">
        <OuazziStar className="mb-7 h-14 w-14" color="#E9B65C" />

        <h2
          id="final-cta-heading"
          className="font-display text-3xl leading-[1.06] font-bold tracking-[-0.02em] text-[#FAF8F3] uppercase sm:text-5xl"
        >
          {t("headline")}
        </h2>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9FAEB5] sm:text-lg">
          {prelaunch ? t("subtitlePrelaunch") : t("subtitleLive")}
        </p>

        {/* Concept B Inline Nocturnal Form */}
        {prelaunch ? (
          <form onSubmit={handleJoin} className="mt-10 w-full space-y-4" noValidate>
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
            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label htmlFor="cta-first-name" className="sr-only">
                  First name
                </label>
                <input
                  id="cta-first-name"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={locale === "fr" ? "Prénom" : locale === "ar" ? "الاسم الأول" : "First name"}
                  className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-5 py-4 text-sm text-[#FAF8F3] placeholder:text-[#9FAEB5] focus:border-[#E9B65C]"
                />
              </div>
              <div className="sm:col-span-5">
                <label htmlFor="cta-email" className="sr-only">
                  {tNews("placeholder")}
                </label>
                <input
                  id="cta-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tNews("placeholder")}
                  className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-5 py-4 text-sm text-[#FAF8F3] placeholder:text-[#9FAEB5] focus:border-[#E9B65C]"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="sm:col-span-3 bg-[#E9B65C] px-5 py-4 font-display text-[13px] font-bold tracking-[0.14em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3] disabled:opacity-60"
              >
                {locale === "en" ? "Join" : tNews("submit")}
              </button>
            </div>

            <label className="mx-auto flex max-w-xl cursor-pointer items-start justify-center gap-2.5 text-start text-xs leading-relaxed text-[#9FAEB5]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#E9B65C]"
              />
              <span>{tNews("consent")}</span>
            </label>

            {status === "success" && (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#E9B65C] uppercase"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{feedback}</span>
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-xs font-medium text-[#F69166]">
                {feedback}
              </p>
            )}

            <div className="pt-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 border-b border-[#E9B65C]/60 pb-1 font-display text-xs font-semibold tracking-[0.16em] text-[#E9B65C] uppercase hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
              >
                <span>{t("ctaPrelaunch")} (8-Step Stay Inquiry)</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </form>
        ) : (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-8 py-4 font-display text-[13px] font-bold tracking-[0.14em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
            >
              <span>{t("ctaLive")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 px-7 py-4 font-display text-[13px] font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              <span>{t("secondaryCta")}</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
