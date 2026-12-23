"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { isPrelaunch, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { TitritStar } from "@/components/ui/BrandMarks";
import { MagneticWrap } from "@/components/animations/Reveal";
import type { Locale } from "@/types/domain";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "العربية" },
];

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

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
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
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
    setLangOpen(false);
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
    { href: "/stay", label: t("stay") },
    { href: "/surf", label: t("surf") },
    { href: "/packages", label: t("packages") },
    { href: "/experiences", label: t("experiences") },
    { href: "/explore", label: t("explore") },
    { href: "/about", label: t("about") },
  ] as const;

  const secondaryLinks = [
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
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solidHeader
            ? "border-b border-[#17252B]/10 bg-[#FAF8F3]/95 text-[#17252B] backdrop-blur-md"
            : "bg-gradient-to-b from-[#17252B]/65 via-[#17252B]/25 to-transparent text-[#FAF8F3]"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-[#E9B65C]"
            aria-label={siteConfig.brand.name}
          >
            <img
              src={solidHeader ? "/branding/titrit-icon.svg" : "/branding/titrit-icon-light.svg"}
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 transition-transform duration-500 group-hover:rotate-6 sm:h-10 sm:w-10"
            />
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-lg font-semibold tracking-[0.22em] sm:text-xl">
                TITRIT
              </span>
              <span
                className={cn(
                  "mt-1 text-[10px] font-semibold tracking-[0.24em] uppercase",
                  solidHeader ? "text-[#123F49]" : "text-[#E9B65C]"
                )}
              >
                SURF CLUB · <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {primaryLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-sm font-medium tracking-wide transition-colors",
                    active
                      ? solidHeader
                        ? "text-[#A44F2C]"
                        : "text-[#E9B65C]"
                      : solidHeader
                        ? "text-[#17252B]/85 hover:text-[#123F49]"
                        : "text-[#FAF8F3]/90 hover:text-[#E9B65C]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-current"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language + Booking CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                className={cn(
                  "inline-flex items-center gap-1.5 border px-2.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors",
                  solidHeader
                    ? "border-[#17252B]/20 text-[#17252B] hover:border-[#123F49]"
                    : "border-[#FAF8F3]/35 text-[#FAF8F3] hover:border-[#E9B65C]"
                )}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">{t("languageLabel")}: </span>
                <span>{locale.toUpperCase()}</span>
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  aria-label={t("languageLabel")}
                  className="absolute end-0 mt-2 w-32 border border-[#17252B]/15 bg-[#FAF8F3] py-1 text-[#17252B] shadow-lg"
                >
                  {LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      role="option"
                      aria-selected={locale === loc.code}
                      onClick={() => switchLocale(loc.code)}
                      className={cn(
                        "flex w-full items-center justify-between px-3.5 py-2 text-start text-xs font-medium transition-colors hover:bg-[#F5EFE4]",
                        locale === loc.code && "font-bold text-[#123F49]"
                      )}
                    >
                      <span>{loc.label}</span>
                      {locale === loc.code && <TitritStar className="h-3 w-3" color="#C66B43" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Booking CTA */}
            <MagneticWrap className="hidden sm:inline-block">
              <Link
                href="/booking"
                className={cn(
                  "inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all",
                  solidHeader
                    ? "bg-[#123F49] text-[#FAF8F3] hover:bg-[#17252B]"
                    : "bg-[#E9B65C] text-[#17252B] hover:bg-[#FAF8F3]"
                )}
              >
                <span>{prelaunch ? t("ctaPrelaunch") : t("ctaLive")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </MagneticWrap>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden",
                solidHeader
                  ? "border-[#17252B]/20 text-[#17252B]"
                  : "border-[#FAF8F3]/35 text-[#FAF8F3]"
              )}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#17252B] px-6 pt-24 pb-10 text-[#FAF8F3] lg:hidden"
        >
          <div className="space-y-8">
            <div className="flex items-center gap-2 text-xs tracking-[0.22em] text-[#E9B65C] uppercase">
              <TitritStar className="h-3.5 w-3.5" />
              <span>
                {siteConfig.brand.location} · <span className="font-tifinagh">ⵜⵉⵜⵔⵉⵜ</span>
              </span>
            </div>

            <nav aria-label="Mobile Primary" className="flex flex-col gap-3">
              {primaryLinks.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline justify-between border-b border-[#FAF8F3]/10 py-3 font-editorial text-3xl text-[#FAF8F3] transition-colors hover:text-[#E9B65C]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-widest text-[#E9B65C]/70">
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
                  className="py-1.5 text-sm text-[#F5EFE4]/80 hover:text-[#E9B65C]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-5 border-t border-[#FAF8F3]/15 pt-6">
            <div className="flex items-center gap-2">
              {LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => switchLocale(loc.code)}
                  className={cn(
                    "border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase",
                    locale === loc.code
                      ? "border-[#E9B65C] bg-[#E9B65C] text-[#17252B]"
                      : "border-[#FAF8F3]/25 text-[#FAF8F3]"
                  )}
                >
                  {loc.label}
                </button>
              ))}
            </div>

            <Link
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#E9B65C] px-6 py-4 text-sm font-bold tracking-[0.16em] text-[#17252B] uppercase"
            >
              <span>{prelaunch ? t("ctaPrelaunch") : t("ctaLive")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom CTA (visible after scrolling hero, hidden on /booking & /admin) */}
      {scrolled && !menuOpen && !pathname.startsWith("/booking") && !pathname.startsWith("/admin") && (
        <div className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[#17252B]/12 bg-[#FAF8F3]/95 px-4 pt-3 backdrop-blur-md sm:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-editorial text-sm font-semibold text-[#17252B]">
                TITRIT SURF CLUB
              </p>
              <p className="truncate text-[11px] text-[#46575E]">{siteConfig.brand.location}</p>
            </div>
            <Link
              href="/booking"
              className="shrink-0 bg-[#123F49] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase"
            >
              {prelaunch ? t("ctaPrelaunch") : t("ctaLive")}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
