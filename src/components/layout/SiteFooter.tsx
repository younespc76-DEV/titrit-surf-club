"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Camera, CheckCircle2, MessageCircle } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { AmazighGeometricBorder, TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tNews = useTranslations("newsletter");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const whatsappUrl = getWhatsAppUrl();

  const handleSubscribe = async (e: React.FormEvent) => {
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
          email,
          locale,
          source: "footer",
          consentGranted: true,
          website: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.message || "Could not subscribe. Please check your email.");
        return;
      }
      setStatus("success");
      setFeedback(tNews("success"));
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <footer className="relative bg-[#17252B] text-[#F5EFE4] pb-20 sm:pb-0">
      <AmazighGeometricBorder className="text-[#E9B65C]" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-6 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <img
                src="/branding/titrit-icon-light.svg"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12"
              />
              <div>
                <p className="font-editorial text-2xl tracking-[0.22em] text-[#FAF8F3]">TITRIT</p>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-[#E9B65C] uppercase">
                  SURF CLUB · <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span>
                </p>
              </div>
            </Link>

            <p className="font-editorial text-xl italic text-[#FAF8F3]/95 rtl:not-italic">{t("slogan")}</p>
            <p className="text-sm leading-relaxed text-[#F5EFE4]/70">{t("amazighLine")}</p>

            {/* Dynamically rendered ONLY when configured */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#FAF8F3]/20 px-3.5 py-2 text-xs text-[#FAF8F3] hover:border-[#E9B65C] hover:text-[#E9B65C]"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#FAF8F3]/20 px-3.5 py-2 text-xs text-[#FAF8F3] hover:border-[#E9B65C] hover:text-[#E9B65C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-xs text-[#E9B65C] underline-offset-4 hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div className="space-y-3">
              <p className="eyebrow text-[#E9B65C]">{t("surfCol")}</p>
              <ul className="space-y-2.5 text-sm text-[#F5EFE4]/80">
                <li><Link href="/stay" className="hover:text-[#E9B65C]">{tNav("stay")}</Link></li>
                <li><Link href="/surf" className="hover:text-[#E9B65C]">{tNav("surf")}</Link></li>
                <li><Link href="/surf/lessons" className="hover:text-[#E9B65C]">Lessons</Link></li>
                <li><Link href="/surf/rentals" className="hover:text-[#E9B65C]">Rentals</Link></li>
                <li><Link href="/surf/guiding" className="hover:text-[#E9B65C]">Guiding</Link></li>
                <li><Link href="/packages" className="hover:text-[#E9B65C]">{tNav("packages")}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="eyebrow text-[#E9B65C]">{t("exploreCol")}</p>
              <ul className="space-y-2.5 text-sm text-[#F5EFE4]/80">
                <li><Link href="/experiences" className="hover:text-[#E9B65C]">{tNav("experiences")}</Link></li>
                <li><Link href="/explore" className="hover:text-[#E9B65C]">{tNav("explore")}</Link></li>
                <li><Link href="/gallery" className="hover:text-[#E9B65C]">{tNav("gallery")}</Link></li>
                <li><Link href="/journal" className="hover:text-[#E9B65C]">{tNav("journal")}</Link></li>
                <li><Link href="/about" className="hover:text-[#E9B65C]">{tNav("about")}</Link></li>
              </ul>
            </div>

            <div className="col-span-2 space-y-3 sm:col-span-1">
              <p className="eyebrow text-[#E9B65C]">{t("infoCol")}</p>
              <ul className="space-y-2.5 text-sm text-[#F5EFE4]/80">
                <li><Link href="/booking" className="hover:text-[#E9B65C]">{tNav("ctaPrelaunch")}</Link></li>
                <li><Link href="/faq" className="hover:text-[#E9B65C]">{tNav("faq")}</Link></li>
                <li><Link href="/contact" className="hover:text-[#E9B65C]">{tNav("contact")}</Link></li>
                <li><Link href="/privacy" className="hover:text-[#E9B65C]">{t("privacy")}</Link></li>
                <li><Link href="/terms" className="hover:text-[#E9B65C]">{t("terms")}</Link></li>
                <li><Link href="/admin" className="text-[#F5EFE4]/55 hover:text-[#E9B65C]">{t("admin")}</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2 text-[#E9B65C]">
              <TitritStar className="h-4 w-4" />
              <p className="eyebrow">{tNews("title")}</p>
            </div>
            <p className="text-sm leading-relaxed text-[#F5EFE4]/75">{tNews("subtitle")}</p>

            <form onSubmit={handleSubscribe} className="space-y-3" noValidate>
              {/* Honeypot field */}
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
              <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  {tNews("placeholder")}
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tNews("placeholder")}
                  className="min-w-0 flex-1 border border-[#FAF8F3]/25 bg-[#123F49]/35 px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-[#F5EFE4]/50 focus:border-[#E9B65C]"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center gap-2 bg-[#E9B65C] px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3] disabled:opacity-60"
                >
                  <span>{tNews("submit")}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#F5EFE4]/75">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#E9B65C]"
                />
                <span>{tNews("consent")}</span>
              </label>

              {status === "success" && (
                <p role="status" className="flex items-center gap-2 text-xs text-[#E9B65C]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-xs text-[#F3A884]">
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF8F3]/12 pt-8 text-xs text-[#F5EFE4]/60 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {t("copyright")}
            </p>
            <p>{t("attribution")}</p>
          </div>

          <div className="flex items-center gap-2">
            {(["en", "fr", "ar"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => router.replace(pathname, { locale: code })}
                className={
                  locale === code
                    ? "border border-[#E9B65C] px-2.5 py-1 font-semibold text-[#E9B65C]"
                    : "border border-[#FAF8F3]/15 px-2.5 py-1 text-[#F5EFE4]/70 hover:text-[#FAF8F3]"
                }
              >
                {code === "ar" ? "العربية" : code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
