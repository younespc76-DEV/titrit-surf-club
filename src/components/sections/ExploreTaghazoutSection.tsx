"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AlertTriangle, ArrowRight, Compass, Map as MapIcon, Image as ImageIcon, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TAGHAZOUT_DESTINATIONS } from "@/content/explore-and-gallery";
import { cn, tLoc } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";
import { ConceptBadge, TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 07 / EXPLORE TAGHAZOUT (Off White #FAF8F3)
 * Left 5 cols: bold headline + hairline numbered spot buttons.
 * Right 7 cols: coastal photo / interactive Souss-Massa SVG coastline map toggle + Selected Destination card with Starlight Gold star.
 */
export function ExploreTaghazoutSection({
  compact = false,
  hideHeader = false,
}: {
  compact?: boolean;
  hideHeader?: boolean;
}) {
  const t = useTranslations("exploreSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const [selectedId, setSelectedId] = useState(TAGHAZOUT_DESTINATIONS[0]!.id);
  const [viewMode, setViewMode] = useState<"photo" | "map">("map");

  const selected =
    TAGHAZOUT_DESTINATIONS.find((d) => d.id === selectedId) || TAGHAZOUT_DESTINATIONS[0]!;

  return (
    <section
      id="explore"
      aria-labelledby="explore-taghazout-heading"
      className="border-t border-[#CBC6BC] bg-[#FAF8F3] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left 5-Column Editorial Spot Index */}
          <div className="lg:col-span-5">
            {!hideHeader && (
              <>
                <span className="eyebrow mb-4 block text-[#974722]">07 / {t("eyebrow")}</span>
                <h2
                  id="explore-taghazout-heading"
                  className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-5xl lg:text-[4rem]"
                >
                  {locale === "ar" ? (
                    t("headline")
                  ) : (
                    <>
                      {t("headline")}
                      <span className="mt-1 block font-headline font-medium lowercase italic text-[#123F49]">
                        an endless ocean.
                      </span>
                    </>
                  )}
                </h2>
              </>
            )}

            <div className="mt-10 flex flex-col border-t border-[#CBC6BC]">
              {TAGHAZOUT_DESTINATIONS.map((spot, idx) => {
                const active = spot.id === selected.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center justify-between border-b border-[#CBC6BC] py-4 text-start transition-colors",
                      active ? "text-[#974722]" : "text-[#17252B] hover:text-[#974722]"
                    )}
                  >
                    <span className="font-display text-base font-semibold tracking-wide uppercase sm:text-lg">
                      0{idx + 1} · {tLoc(spot.localizedName, locale)}
                    </span>
                    {active ? (
                      <Star
                        className="h-4 w-4 shrink-0 fill-[#E9B65C] text-[#E9B65C]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#974722] rtl:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {compact && (
              <div className="mt-8">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase hover:border-[#974722] hover:text-[#974722]"
                >
                  <span>{t("fullGuideCta")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Right 7-Column Interactive Map / Photo + Concept A Selected Destination Card */}
          <div className="space-y-6 lg:col-span-7">
            {/* View Mode Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow inline-flex items-center gap-2 text-[#49473F]">
                <Compass className="h-3.5 w-3.5 text-[#974722]" aria-hidden="true" />
                <span>
                  {selected.coordinates.lat.toFixed(4)}° N ·{" "}
                  {Math.abs(selected.coordinates.lng).toFixed(4)}° W
                </span>
              </span>

              <div className="inline-flex border border-[#CBC6BC]">
                <button
                  type="button"
                  onClick={() => setViewMode("map")}
                  aria-pressed={viewMode === "map"}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors",
                    viewMode === "map"
                      ? "bg-[#123F49] text-[#FAF8F3]"
                      : "bg-[#FAF8F3] text-[#17252B] hover:bg-[#F5EFE4]"
                  )}
                >
                  <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Coast Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("photo")}
                  aria-pressed={viewMode === "photo"}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors",
                    viewMode === "photo"
                      ? "bg-[#123F49] text-[#FAF8F3]"
                      : "bg-[#FAF8F3] text-[#17252B] hover:bg-[#F5EFE4]"
                  )}
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Spot Photo</span>
                </button>
              </div>
            </div>

            {/* Interactive SVG Souss-Massa Coastline Map OR High-Res Spot Photo */}
            {viewMode === "map" ? (
              <div className="relative overflow-hidden border border-[#CBC6BC] bg-[#123F49] p-4 sm:p-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#FAF8F3]/15 bg-[#0E313A]">
                  <svg
                    viewBox="0 0 1000 640"
                    className="h-full w-full"
                    role="img"
                    aria-label="Interactive Souss-Massa coastline map showing verified surf spots around Taghazout"
                  >
                    <g stroke="#FAF8F3" strokeOpacity="0.1" fill="none">
                      <path d="M40 80 Q150 220 220 360 T440 620" strokeWidth="1.5" />
                      <path d="M90 40 Q200 180 280 340 T510 620" strokeWidth="1.2" />
                      <path d="M150 20 Q260 170 340 330 T570 620" strokeWidth="1" />
                    </g>
                    <path
                      d="M270 0 L1000 0 L1000 640 L635 640 C600 570, 560 490, 520 435 C490 390, 460 355, 435 322 C412 295, 385 288, 372 280 C340 250, 290 190, 255 128 C236 92, 245 45, 270 0 Z"
                      fill="#17252B"
                      stroke="#E9B65C"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                    />
                    <path
                      d="M270 112 Q355 215 445 325 T642 545"
                      fill="none"
                      stroke="#FAF8F3"
                      strokeOpacity="0.22"
                      strokeWidth="2"
                      strokeDasharray="4 6"
                    />
                    <text
                      x="68"
                      y="320"
                      fill="#FAF8F3"
                      fillOpacity="0.24"
                      fontSize="22"
                      letterSpacing="12"
                    >
                      ATLANTIC OCEAN
                    </text>
                    <text
                      x="720"
                      y="115"
                      fill="#E9B65C"
                      fillOpacity="0.45"
                      fontSize="14"
                      letterSpacing="6"
                    >
                      ATLAS FOOTHILLS
                    </text>

                    {TAGHAZOUT_DESTINATIONS.map((spot) => {
                      const isActive = spot.id === selected.id;
                      const fill =
                        spot.skillLevel === "advanced"
                          ? "#C66B43"
                          : spot.kind === "nature"
                            ? "#5AA897"
                            : "#E9B65C";

                      return (
                        <g
                          key={spot.id}
                          transform={`translate(${spot.mapPoint.x}, ${spot.mapPoint.y})`}
                          onClick={() => setSelectedId(spot.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedId(spot.id);
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${spot.name}`}
                          aria-pressed={isActive}
                          className="cursor-pointer focus:outline-none"
                        >
                          {isActive && (
                            <circle
                              r="22"
                              fill={fill}
                              fillOpacity="0.25"
                              stroke={fill}
                              strokeWidth="1.5"
                            />
                          )}
                          <circle
                            r={isActive ? 9 : 6.5}
                            fill={fill}
                            stroke="#17252B"
                            strokeWidth="2.5"
                          />
                          <text
                            x={spot.id === "anchor-point" ? -16 : 14}
                            y={spot.id === "hash-point" ? -12 : 4}
                            textAnchor={spot.id === "anchor-point" ? "end" : "start"}
                            fill="#FAF8F3"
                            fillOpacity={isActive ? 1 : 0.78}
                            fontSize={isActive ? "15" : "12.5"}
                            fontWeight={isActive ? "700" : "500"}
                          >
                            {spot.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            ) : (
              <div className="editorial-image-wrap relative h-[360px] w-full sm:h-[440px]">
                <img
                  src={assetUrl(selected.image)}
                  alt={tLoc(selected.localizedName, locale)}
                  width={1400}
                  height={933}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 start-4">
                  <ConceptBadge
                    label={
                      selected.isRealLocationPhoto
                        ? tCommon("realLocationLabel")
                        : tCommon("conceptImageLabel")
                    }
                    tone={selected.isRealLocationPhoto ? "light" : "dark"}
                  />
                </div>
              </div>
            )}

            {/* Concept A Selected Destination Box */}
            <div className="border border-[#CBC6BC] bg-[#F5EFE4] p-7">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-2">
                  <span className="eyebrow block text-[#974722]">SELECTED DESTINATION</span>
                  <h3 className="font-display text-2xl font-semibold text-[#17252B] uppercase">
                    {tLoc(selected.localizedName, locale)}
                  </h3>
                  <p className="max-w-prose text-[15px] leading-relaxed text-[#49473F]">
                    {tLoc(selected.description, locale)}
                  </p>
                </div>
                <TitritStar className="h-8 w-8 shrink-0" color="#E9B65C" />
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#CBC6BC] pt-5 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-semibold tracking-wider text-[#123F49] uppercase">
                    {t("distanceLabel")}
                  </dt>
                  <dd className="mt-1 text-[#17252B]">
                    {tLoc(selected.distanceFromTaghazout, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wider text-[#123F49] uppercase">
                    {t("driveLabel")}
                  </dt>
                  <dd className="mt-1 text-[#17252B]">{tLoc(selected.driveTime, locale)}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-semibold tracking-wider text-[#123F49] uppercase">
                    {t("levelLabel")}
                  </dt>
                  <dd
                    className={cn(
                      "mt-1 font-semibold",
                      selected.skillLevel === "advanced" ? "text-[#974722]" : "text-[#17252B]"
                    )}
                  >
                    {tLoc(selected.skillGuidance, locale)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 border-t border-[#CBC6BC] pt-3 text-[11px] text-[#49473F]">
                {t("locationDisclaimer")}
              </p>
            </div>
          </div>
        </div>

        {/* Ocean Safety Notice */}
        <div className="mt-10 flex items-start gap-3 border-s-4 border-[#974722] bg-[#F5EFE4] p-5 text-xs leading-relaxed text-[#17252B] sm:text-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#974722]" aria-hidden="true" />
          <p>{t("safetyNote")}</p>
        </div>
      </div>
    </section>
  );
}
