"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { isPrelaunch, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "AR" },
];

/**
 * Concept 2 (Midnight Atlantic) — Centered 3-Column Celestial Navigation
 * Left: primary editorial links
 * Center: stacked Starlight Gold 4-point star + TITRIT + ⵜⵉⵜⵔⵉⵜ · TAGHAZOUT
 * Right: inline EN / FR / AR + Starlight Gold outline pill CTA
 */
export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const prelaunch = isPrelaunch();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const switchLocale = (nextLocale: Locale) => {
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("titrit_locale", nextLocale);
      } catch {
        // ignore storage errors
      }
    }
    router.replace(pathname, { locale: nextLocale });
  };

  const primaryLinks = [
    { href: "/about", label: t("about") },
    { href: "/stay", label: t("stay") },
    { href: "/surf", label: t("surf") },
    { href: "/packages", label: t("packages") },
    { href: "/explore", label: t("explore") },
  ] as const;

  const secondaryLinks = [
    { href: "/experiences", label: t("experiences") },
    { href: "/gallery", label: t("gallery") },
    { href: "/journal", label: t("journal") },
    { href: "/faq", label: t("faq") },
    { href: "/contact", label: t("contact") },
  ] as const;

  const solidHeader = scrolled || !isHome || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 text-[#FAF8F3]",
          solidHeader
            ? "border-b border-[#FAF8F3]/12 bg-[#17252B]/95 backdrop-blur-md"
            : "bg-gradient-to-b from-[#17252B]/85 via-[#17252B]/35 to-transparent"
        )}
      >
        <div className="mx-auto grid h-24 max-w-[1440px] grid-cols-2 items-center px-5 sm:px-8 lg:grid-cols-3 lg:px-16">
          {/* Desktop Left Column: Minimalist Navigation Links */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {primaryLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors",
                    active ? "text-[#E9B65C]" : "text-[#FAF8F3] hover:text-[#E9B65C]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Center Column (Left on Mobile): Centered Celestial Star + TITRIT Stack */}
          <Link
            href="/"
            className="group flex items-center gap-3 lg:flex-col lg:items-center lg:justify-center lg:gap-0"
          >
            <TitritStar
              className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:rotate-45 lg:mb-1 lg:h-8 lg:w-8"
              color="#E9B65C"
            />
            <div className="flex flex-col leading-none lg:items-center">
              <span className="font-display text-xl font-bold tracking-[0.2em] text-[#FAF8F3] uppercase sm:text-2xl">
                TITRIT
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#FAF8F3]/85 uppercase">
                <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span> · TAGHAZOUT
              </span>
            </div>
          </Link>

          {/* Desktop Right Column: EN / FR / AR + Gold Outline Pill CTA */}
          <div className="hidden items-center justify-end gap-6 lg:flex">
            <div
              role="group"
              aria-label={t("languageLabel")}
              className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#FAF8F3] uppercase"
            >
              {LOCALES.map((loc, idx) => (
                <span key={loc.code} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true" className="opacity-45">/</span>}
                  <button
                    type="button"
                    onClick={() => switchLocale(loc.code)}
                    aria-pressed={locale === loc.code}
                    className={cn(
                      "px-0.5 py-1 transition-colors",
                      locale === loc.code
                        ? "font-bold text-[#E9B65C]"
                        : "text-[#FAF8F3]/80 hover:text-[#E9B65C]"
                    )}
                  >
                    {loc.label}
                  </button>
                </span>
              ))}
            </div>

            <Link
              href="/booking"
              className="inline-flex items-center whitespace-nowrap rounded-full border border-[#E9B65C] px-6 py-2.5 font-display text-[13px] font-semibold tracking-[0.14em] text-[#E9B65C] uppercase transition-colors hover:bg-[#E9B65C] hover:text-[#17252B]"
            >
              {prelaunch ? (locale === "en" ? "Reserve Interest" : t("ctaPrelaunch")) : t("ctaLive")}
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center justify-end gap-2.5 lg:hidden">
            <div
              role="group"
              aria-label={t("languageLabel")}
              className="flex items-center gap-1 border border-[#FAF8F3]/25 px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#FAF8F3] uppercase"
            >
              {LOCALES.map((loc, idx) => (
                <span key={loc.code} className="inline-flex items-center gap-1">
                  {idx > 0 && <span className="opacity-40">/</span>}
                  <button
                    type="button"
                    onClick={() => switchLocale(loc.code)}
                    aria-pressed={locale === loc.code}
                    className={cn(locale === loc.code && "font-bold text-[#E9B65C]")}
                  >
                    {loc.label}
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Concept 2 Full-Screen Nocturnal Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#17252B] px-6 pt-28 pb-10 text-[#FAF8F3] lg:hidden"
        >
          <div className="space-y-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#E9B65C] uppercase">
              <TitritStar className="h-3.5 w-3.5" color="#E9B65C" />
              <span>
                {siteConfig.brand.location} · <span className="font-tifinagh">ⵜⵉⵜⵔⵉⵜ</span>
              </span>
            </div>

            <nav aria-label="Mobile Primary" className="flex flex-col">
              {primaryLinks.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#FAF8F3]/12 py-3.5 font-display text-3xl font-bold tracking-tight text-[#FAF8F3] uppercase transition-colors hover:text-[#E9B65C]"
                >
                  <span>{item.label}</span>
                  <span className="font-headline text-2xl italic text-[#E9B65C] rtl:not-italic">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {secondaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1.5 text-xs font-semibold tracking-[0.14em] text-[#9FAEB5] uppercase hover:text-[#E9B65C]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-[#FAF8F3]/15 pt-6">
            <Link
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-[#E9B65C] px-6 py-4 font-display text-sm font-bold tracking-[0.16em] text-[#17252B] uppercase"
            >
              {prelaunch ? (locale === "en" ? "Reserve Interest" : t("ctaPrelaunch")) : t("ctaLive")}
            </Link>
          </div>
        </div>
      )}

      {/* Nocturnal Mobile Sticky Bottom Bar */}
      {scrolled && !menuOpen && !pathname.startsWith("/booking") && !pathname.startsWith("/admin") && (
        <div className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[#FAF8F3]/12 bg-[#17252B]/95 px-4 pt-3 backdrop-blur-md sm:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold tracking-wider text-[#FAF8F3] uppercase">
                TITRIT SURF CLUB
              </p>
              <p className="truncate text-[11px] text-[#9FAEB5]">{siteConfig.brand.location}</p>
            </div>
            <Link
              href="/booking"
              className="shrink-0 rounded-full border border-[#E9B65C] px-5 py-2 font-display text-xs font-semibold tracking-[0.14em] text-[#E9B65C] uppercase"
            >
              {prelaunch ? t("ctaPrelaunch") : t("ctaLive")}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
