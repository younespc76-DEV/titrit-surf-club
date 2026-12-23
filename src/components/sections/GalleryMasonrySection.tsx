"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GALLERY_ITEMS } from "@/content/explore-and-gallery";
import { cn, tLoc } from "@/lib/utils";
import { ConceptBadge, SectionHeader } from "@/components/ui/BrandMarks";
import type { GalleryCategory, Locale } from "@/types/domain";

const CATEGORIES: ("all" | GalleryCategory)[] = [
  "all",
  "surf",
  "taghazout",
  "lifestyle",
  "accommodation",
  "culture",
];

export function GalleryMasonrySection({
  limit,
  hideHeader = false,
}: {
  limit?: number;
  hideHeader?: boolean;
}) {
  const t = useTranslations("gallerySection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;

  const [activeCategory, setActiveCategory] = useState<"all" | GalleryCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevImage = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length));
  }, [visibleItems.length]);
  const nextImage = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % visibleItems.length));
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, closeLightbox, prevImage, nextImage]);

  const activeItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section
      aria-labelledby="gallery-masonry-heading"
      className="bg-[#FAF8F3] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("eyebrow")}
              title={<span id="gallery-masonry-heading">{t("headline")}</span>}
              subtitle={t("subtitle")}
            />

            {limit && (
              <Link
                href="/gallery"
                className="inline-flex shrink-0 items-center gap-2 border border-[#123F49] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#123F49] uppercase transition-colors hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <span>{t("viewAll")}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIdx(null);
              }}
              className={cn(
                "border px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors",
                activeCategory === cat
                  ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                  : "border-[#17252B]/18 bg-transparent text-[#17252B] hover:border-[#C66B43]"
              )}
            >
              {t(`categories.${cat}`)}
            </button>
          ))}
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group relative break-inside-avoid overflow-hidden border border-[#17252B]/10 bg-[#F5EFE4]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open ${tLoc(item.title, locale)} in lightbox`}
                className="editorial-image-wrap relative block w-full text-start"
              >
                <img
                  src={item.src}
                  alt={tLoc(item.alt, locale)}
                  width={item.width}
                  height={item.height}
                  className="h-auto w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 start-3">
                  <ConceptBadge
                    label={
                      item.imageKind === "concept"
                        ? tCommon("conceptImageLabel")
                        : tCommon("realLocationLabel")
                    }
                    tone={item.imageKind === "concept" ? "dark" : "light"}
                  />
                </div>
                <span className="absolute end-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-[#17252B]/75 text-[#FAF8F3] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="space-y-1 p-4">
                <p className="font-editorial text-lg font-medium text-[#17252B]">
                  {tLoc(item.title, locale)}
                </p>
                <p className="text-xs leading-relaxed text-[#46575E]">
                  {tLoc(item.caption, locale)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox with Keyboard & Swipe Navigation */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tLoc(activeItem.title, locale)}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#17252B]/96 p-4 text-[#FAF8F3] backdrop-blur-md sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (Math.abs(dx) > 45) {
              if (dx > 0) prevImage();
              else nextImage();
            }
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#E9B65C]">
              {lightboxIdx + 1} / {visibleItems.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={tCommon("close")}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto flex min-h-0 max-w-5xl flex-1 items-center justify-center py-4">
            <button
              type="button"
              onClick={prevImage}
              aria-label={tCommon("previous")}
              className="absolute start-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 bg-[#17252B]/70 text-[#FAF8F3] hover:border-[#E9B65C] sm:-start-4"
            >
              <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
            </button>

            <img
              src={activeItem.src}
              alt={tLoc(activeItem.alt, locale)}
              className="max-h-[70vh] w-auto max-w-full object-contain"
            />

            <button
              type="button"
              onClick={nextImage}
              aria-label={tCommon("next")}
              className="absolute end-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 bg-[#17252B]/70 text-[#FAF8F3] hover:border-[#E9B65C] sm:-end-4"
            >
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>

          <div className="mx-auto max-w-2xl text-center">
            <ConceptBadge
              label={
                activeItem.imageKind === "concept"
                  ? tCommon("conceptImageLabel")
                  : tCommon("realLocationLabel")
              }
            />
            <h3 className="mt-2 font-editorial text-2xl font-medium">
              {tLoc(activeItem.title, locale)}
            </h3>
            <p className="mt-1 text-sm text-[#F5EFE4]/75">{tLoc(activeItem.caption, locale)}</p>
          </div>
        </div>
      )}
    </section>
  );
}
