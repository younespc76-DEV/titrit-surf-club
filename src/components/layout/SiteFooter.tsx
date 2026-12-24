"use client";

import { useLocale, useTranslations } from "next-intl";
import { Camera, MessageCircle } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept 2 (Midnight Atlantic) — Minimalist Nocturnal Celestial Footer
 */
export function SiteFooter() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="border-t border-[#FAF8F3]/10 bg-[#17252B] text-[#FAF8F3] pb-20 sm:pb-0">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-16">
        {/* Clean Minimal Nocturnal Links Strip */}
        <div className="flex flex-col justify-between gap-10 border-b border-[#FAF8F3]/10 pb-10 lg:flex-row lg:items-center">
          <Link href="/" className="inline-flex items-center gap-3">
            <TitritStar className="h-7 w-7 shrink-0" color="#E9B65C" />
            <div>
              <p className="font-display text-lg font-bold tracking-[0.2em] uppercase">
                TITRIT SURF CLUB
              </p>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9FAEB5] uppercase">
                <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span> · TAGHAZOUT, MOROCCO
              </p>
            </div>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-semibold tracking-[0.15em] text-[#9FAEB5] uppercase"
          >
            <Link href="/stay" className="hover:text-[#E9B65C]">{tNav("stay")}</Link>
            <Link href="/surf" className="hover:text-[#E9B65C]">{tNav("surf")}</Link>
            <Link href="/packages" className="hover:text-[#E9B65C]">{tNav("packages")}</Link>
            <Link href="/experiences" className="hover:text-[#E9B65C]">{tNav("experiences")}</Link>
            <Link href="/explore" className="hover:text-[#E9B65C]">{tNav("explore")}</Link>
            <Link href="/gallery" className="hover:text-[#E9B65C]">{tNav("gallery")}</Link>
            <Link href="/journal" className="hover:text-[#E9B65C]">{tNav("journal")}</Link>
            <Link href="/about" className="hover:text-[#E9B65C]">{tNav("about")}</Link>
            <Link href="/faq" className="hover:text-[#E9B65C]">{tNav("faq")}</Link>
            <Link href="/contact" className="hover:text-[#E9B65C]">{tNav("contact")}</Link>
            <Link href="/privacy" className="hover:text-[#E9B65C]">{t("privacy")}</Link>
            <Link href="/terms" className="hover:text-[#E9B65C]">{t("terms")}</Link>
            <Link href="/admin" className="text-[#9FAEB5]/65 hover:text-[#E9B65C]">{t("admin")}</Link>
          </nav>
        </div>

        {/* Concept 2 Bottom Signature Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs font-semibold tracking-[0.18em] text-[#9FAEB5] uppercase sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>TITRIT SURF CLUB · ⵜⵉⵜⵔⵉⵜ</span>
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF8F3] hover:text-[#E9B65C]"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF8F3] hover:text-[#E9B65C]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span>Made for the ocean. Rooted in Morocco.</span>
            <div className="flex items-center gap-1.5 border-s border-[#FAF8F3]/15 ps-4">
              {(["en", "fr", "ar"] as const).map((code, idx) => (
                <span key={code} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span className="opacity-40">/</span>}
                  <button
                    type="button"
                    onClick={() => router.replace(pathname, { locale: code })}
                    className={
                      locale === code
                        ? "font-bold text-[#E9B65C]"
                        : "text-[#9FAEB5] hover:text-[#FAF8F3]"
                    }
                  >
                    {code.toUpperCase()}
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
