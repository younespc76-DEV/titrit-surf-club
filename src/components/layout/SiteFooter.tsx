"use client";

import { useLocale, useTranslations } from "next-intl";
import { Camera, MessageCircle } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { AmazighGeometricBorder } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept A Monumental Editorial Footer
 * - Giant 112px Space Grotesk TITRIT wordmark anchor
 * - Clean uppercase horizontal navigation & info links
 * - Preserves dynamic configured contact/social links & language switcher
 */
export function SiteFooter() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="bg-[#17252B] text-[#FAF8F3] pb-20 sm:pb-0">
      <AmazighGeometricBorder className="text-[#E9B65C]" />

      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-12 sm:px-8 lg:px-16">
        {/* Top Monumental Row */}
        <div className="flex flex-col justify-between gap-12 border-b border-[#FAF8F3]/15 pb-14 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow mb-3 block text-[#E9B65C]">
              TAGHAZOUT · MOROCCO · <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span>
            </span>
            <Link
              href="/"
              className="block font-display text-6xl leading-[0.9] font-bold tracking-[-0.03em] text-[#FAF8F3] uppercase sm:text-8xl lg:text-[7rem]"
            >
              TITRIT
            </Link>
            <p className="mt-4 font-headline text-2xl italic text-[#FAF8F3]/90 rtl:not-italic">
              {t("slogan")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-3">
            <div className="space-y-3">
              <p className="eyebrow text-[#E9B65C]">{t("surfCol")}</p>
              <ul className="space-y-2.5 text-[13px] font-semibold tracking-[0.14em] uppercase">
                <li><Link href="/stay" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("stay")}</Link></li>
                <li><Link href="/surf" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("surf")}</Link></li>
                <li><Link href="/surf/lessons" className="text-[#9FAEB5] hover:text-[#E9B65C]">Lessons</Link></li>
                <li><Link href="/surf/rentals" className="text-[#9FAEB5] hover:text-[#E9B65C]">Rentals</Link></li>
                <li><Link href="/surf/guiding" className="text-[#9FAEB5] hover:text-[#E9B65C]">Guiding</Link></li>
                <li><Link href="/packages" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("packages")}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="eyebrow text-[#E9B65C]">{t("exploreCol")}</p>
              <ul className="space-y-2.5 text-[13px] font-semibold tracking-[0.14em] uppercase">
                <li><Link href="/experiences" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("experiences")}</Link></li>
                <li><Link href="/explore" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("explore")}</Link></li>
                <li><Link href="/gallery" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("gallery")}</Link></li>
                <li><Link href="/journal" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("journal")}</Link></li>
                <li><Link href="/about" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("about")}</Link></li>
              </ul>
            </div>

            <div className="col-span-2 space-y-3 sm:col-span-1">
              <p className="eyebrow text-[#E9B65C]">{t("infoCol")}</p>
              <ul className="space-y-2.5 text-[13px] font-semibold tracking-[0.14em] uppercase">
                <li><Link href="/booking" className="text-[#FAF8F3] hover:text-[#E9B65C]">{tNav("ctaPrelaunch")}</Link></li>
                <li><Link href="/faq" className="text-[#9FAEB5] hover:text-[#E9B65C]">{tNav("faq")}</Link></li>
                <li><Link href="/contact" className="text-[#9FAEB5] hover:text-[#E9B65C]">{tNav("contact")}</Link></li>
                <li><Link href="/privacy" className="text-[#9FAEB5] hover:text-[#E9B65C]">{t("privacy")}</Link></li>
                <li><Link href="/terms" className="text-[#9FAEB5] hover:text-[#E9B65C]">{t("terms")}</Link></li>
                <li><Link href="/admin" className="text-[#9FAEB5]/70 hover:text-[#E9B65C]">{t("admin")}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Meta Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-7 text-xs font-semibold tracking-[0.16em] text-[#9FAEB5] uppercase sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Made for the ocean. Rooted in Morocco.</span>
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
            {siteConfig.contact.email && (
              <a href={`mailto:${siteConfig.contact.email}`} className="text-[#E9B65C] hover:underline">
                {siteConfig.contact.email}
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span>TITRIT SURF CLUB — {siteConfig.mode === "prelaunch" ? "COMING SOON" : "TAGHAZOUT"}</span>
            <div className="flex items-center gap-1.5 border-s border-[#FAF8F3]/20 ps-4">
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
                    {code === "ar" ? "AR" : code.toUpperCase()}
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
