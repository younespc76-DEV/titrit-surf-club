"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GALLERY_ITEMS } from "@/content/explore-and-gallery";
import { cn, tLoc } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import type { GalleryCategory, Locale } from "@/types/domain";

const CATEGORIES: ("all" | GalleryCategory)[] = [
  "all",
  "surf",
  "taghazout",
  "lifestyle",
  "accommodation",
  "culture",
];

/**
 * Concept A — Section 08 / VISUAL ARCHIVE (Warm Sand #F5EFE4)
 */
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
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length
    );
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
      className="border-t border-[#CBC6BC] bg-[#F5EFE4] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {!hideHeader && (
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="eyebrow mb-3 block text-[#974722]">08 / {t("eyebrow")}</span>
              <h2
                id="gallery-masonry-heading"
                className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-5xl lg:text-[4rem]"
              >
                {locale === "ar" ? (
                  t("headline")
                ) : (
                  <>
                    LIGHT, SALT &amp;{" "}
                    <span className="font-headline font-medium lowercase italic text-[#974722]">
                      warm earth.
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#49473F]">
                {t("subtitle")}
              </p>
            </div>

            {limit && (
              <Link
                href="/gallery"
                className="inline-flex shrink-0 items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase hover:border-[#974722] hover:text-[#974722]"
              >
                <span>{t("viewAll")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}

        {/* Filter Tabs */}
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
                "border px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
                activeCategory === cat
                  ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                  : "border-[#CBC6BC] bg-[#FAF8F3] text-[#17252B] hover:border-[#974722]"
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
              className="group relative break-inside-avoid overflow-hidden border border-[#CBC6BC] bg-[#FAF8F3]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open ${tLoc(item.title, locale)} in lightbox`}
                className="editorial-image-wrap relative block w-full text-start"
              >
                <img
                  src={assetUrl(item.src)}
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
                <span className="absolute end-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-[#17252B]/80 text-[#FAF8F3] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="space-y-1 p-4">
                <p className="font-display text-base font-semibold text-[#17252B] uppercase">
                  {tLoc(item.title, locale)}
                </p>
                <p className="text-xs leading-relaxed text-[#49473F]">
                  {tLoc(item.caption, locale)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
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
            <span className="eyebrow text-[#E9B65C]">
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
              src={assetUrl(activeItem.src)}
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
            <h3 className="mt-2 font-display text-2xl font-semibold uppercase">
              {tLoc(activeItem.title, locale)}
            </h3>
            <p className="mt-1 text-sm text-[#9FAEB5]">{tLoc(activeItem.caption, locale)}</p>
          </div>
        </div>
      )}
    </section>
  );
}
