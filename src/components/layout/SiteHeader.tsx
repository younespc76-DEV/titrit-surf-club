"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { isPrelaunch, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { TitritEmblemMark, TitritStar } from "@/components/ui/BrandMarks";
import { MagneticWrap } from "@/components/animations/Reveal";
import type { Locale } from "@/types/domain";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "AR" },
];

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
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solidHeader
            ? "border-b border-[#CBC6BC] bg-[#FAF8F3]/95 text-[#17252B] backdrop-blur-md"
            : "bg-gradient-to-b from-[#17252B]/75 via-[#17252B]/25 to-transparent text-[#FAF8F3]"
        )}
      >
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-16">
          {/* Concept A Custom TITRIT Logo: 4-point star + wave + Space Grotesk wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3.5"
          >
            <TitritEmblemMark
              waveColor={solidHeader ? "#123F49" : "#FAF8F3"}
              className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:rotate-45"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-bold tracking-[0.14em] uppercase">
                TITRIT
              </span>
              <span
                className={cn(
                  "mt-1 text-[11px] font-semibold tracking-[0.18em] uppercase",
                  solidHeader ? "text-[#49473F]" : "text-[#FAF8F3]/90"
                )}
              >
                SURF CLUB · <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span>
              </span>
            </div>
          </Link>

          {/* Concept A Right Navigation Cluster: Uppercase Links + Inline EN/FR/AR + Pill CTA */}
          <div className="hidden items-center gap-8 xl:gap-10 lg:flex">
            <nav aria-label="Primary" className="flex items-center gap-7">
              {primaryLinks.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors",
                      active
                        ? solidHeader
                          ? "text-[#974722]"
                          : "text-[#E9B65C]"
                        : solidHeader
                          ? "text-[#17252B] hover:text-[#974722]"
                          : "text-[#FAF8F3] hover:text-[#E9B65C]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Concept A Inline EN / FR / AR Switcher */}
            <div
              role="group"
              aria-label={t("languageLabel")}
              className={cn(
                "flex items-center gap-1.5 border-s ps-6 text-xs font-semibold tracking-[0.16em] uppercase",
                solidHeader ? "border-[#CBC6BC]" : "border-[#FAF8F3]/25"
              )}
            >
              {LOCALES.map((loc, idx) => (
                <span key={loc.code} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="opacity-45">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => switchLocale(loc.code)}
                    aria-pressed={locale === loc.code}
                    className={cn(
                      "px-0.5 py-1 transition-colors",
                      locale === loc.code
                        ? solidHeader
                          ? "font-bold text-[#974722]"
                          : "font-bold text-[#E9B65C]"
                        : solidHeader
                          ? "text-[#49473F] hover:text-[#123F49]"
                          : "text-[#FAF8F3]/80 hover:text-[#E9B65C]"
                    )}
                  >
                    {loc.label}
                  </button>
                </span>
              ))}
            </div>

            {/* Concept A Pill CTA */}
            <MagneticWrap>
              <Link
                href="/booking"
                className={cn(
                  "inline-flex items-center whitespace-nowrap rounded-full px-6 py-3.5 font-display text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors",
                  solidHeader
                    ? "bg-[#123F49] text-[#FAF8F3] hover:bg-[#974722]"
                    : "bg-[#E9B65C] text-[#17252B] hover:bg-[#FAF8F3]"
                )}
              >
                {prelaunch ? t("ctaPrelaunch") : t("ctaLive")}
              </Link>
            </MagneticWrap>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <div
              role="group"
              aria-label={t("languageLabel")}
              className={cn(
                "flex items-center gap-1 border px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase",
                solidHeader ? "border-[#CBC6BC] text-[#17252B]" : "border-[#FAF8F3]/30 text-[#FAF8F3]"
              )}
            >
              {LOCALES.map((loc, idx) => (
                <span key={loc.code} className="inline-flex items-center gap-1">
                  {idx > 0 && <span className="opacity-40">/</span>}
                  <button
                    type="button"
                    onClick={() => switchLocale(loc.code)}
                    aria-pressed={locale === loc.code}
                    className={cn(
                      locale === loc.code &&
                        (solidHeader ? "font-bold text-[#974722]" : "font-bold text-[#E9B65C]")
                    )}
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
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center border transition-colors",
                solidHeader ? "border-[#CBC6BC] text-[#17252B]" : "border-[#FAF8F3]/30 text-[#FAF8F3]"
              )}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Concept A Full-Screen Editorial Mobile Drawer */}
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
              <TitritStar className="h-3.5 w-3.5" />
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
              {prelaunch ? t("ctaPrelaunch") : t("ctaLive")}
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Pill Bar */}
      {scrolled && !menuOpen && !pathname.startsWith("/booking") && !pathname.startsWith("/admin") && (
        <div className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[#CBC6BC] bg-[#FAF8F3]/95 px-4 pt-3 backdrop-blur-md sm:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold tracking-wider text-[#17252B] uppercase">
                TITRIT SURF CLUB
              </p>
              <p className="truncate text-[11px] text-[#49473F]">{siteConfig.brand.location}</p>
            </div>
            <Link
              href="/booking"
              className="shrink-0 rounded-full bg-[#974722] px-5 py-2.5 font-display text-xs font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase"
            >
              {prelaunch ? t("ctaPrelaunch") : t("ctaLive")}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
