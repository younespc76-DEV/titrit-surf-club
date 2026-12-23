"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AlertTriangle, ArrowUpRight, Compass, MapPin, Navigation, Waves } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TAGHAZOUT_DESTINATIONS } from "@/content/explore-and-gallery";
import { cn, tLoc } from "@/lib/utils";
import { ConceptBadge, SectionHeader } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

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

  const selected =
    TAGHAZOUT_DESTINATIONS.find((d) => d.id === selectedId) || TAGHAZOUT_DESTINATIONS[0]!;

  return (
    <section
      aria-labelledby="explore-taghazout-heading"
      className="bg-[#F5EFE4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("eyebrow")}
              title={<span id="explore-taghazout-heading">{t("headline")}</span>}
              subtitle={t("subtitle")}
            />

            {compact && (
              <Link
                href="/explore"
                className="inline-flex shrink-0 items-center gap-2 border border-[#123F49] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#123F49] uppercase transition-colors hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <span>{t("fullGuideCta")}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}

        {/* Interactive Souss-Massa Atlantic Coast Map + Live Destination Detail Card */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Illustrated Topographic Coastline Map */}
          <div className="relative overflow-hidden border border-[#17252B]/15 bg-[#123F49] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between text-xs text-[#F5EFE4]/80">
              <span className="inline-flex items-center gap-2 font-semibold tracking-[0.18em] text-[#E9B65C] uppercase">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Souss-Massa · Atlantic Coast</span>
              </span>
              <span className="font-mono text-[11px] opacity-75">30.55° N, 9.71° W</span>
            </div>

            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#FAF8F3]/15 bg-[#0E313A]">
              <svg
                viewBox="0 0 1000 640"
                className="h-full w-full"
                role="img"
                aria-label="Interactive coastal map of Taghazout, Anchor Point, Panorama Beach, Hash Point, Tamraght, Banana Beach, Imsouane, Paradise Valley, and Agadir"
              >
                {/* Atlantic Ocean contour ripples */}
                <g stroke="#FAF8F3" strokeOpacity="0.1" fill="none">
                  <path d="M40 80 Q150 220 220 360 T440 620" strokeWidth="1.5" />
                  <path d="M90 40 Q200 180 280 340 T510 620" strokeWidth="1.2" />
                  <path d="M150 20 Q260 170 340 330 T570 620" strokeWidth="1" />
                </g>

                {/* Moroccan Coastal Landmass + Atlas Foothills */}
                <path
                  d="M270 0 L1000 0 L1000 640 L635 640 C600 570, 560 490, 520 435 C490 390, 460 355, 435 322 C412 295, 385 288, 372 280 C340 250, 290 190, 255 128 C236 92, 245 45, 270 0 Z"
                  fill="#23373F"
                  stroke="#E9B65C"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                />

                {/* Subtle inland Atlas elevation contours */}
                <path
                  d="M520 120 Q680 180 820 140 T980 210"
                  fill="none"
                  stroke="#C66B43"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M560 240 Q720 290 860 240 T990 310"
                  fill="none"
                  stroke="#C66B43"
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />

                {/* Coastal road N1 subtle hint */}
                <path
                  d="M270 112 Q355 215 445 325 T642 545"
                  fill="none"
                  stroke="#F5EFE4"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                  strokeDasharray="3 5"
                />

                {/* Compass & Ocean Labels */}
                <text
                  x="70"
                  y="320"
                  fill="#FAF8F3"
                  fillOpacity="0.26"
                  fontSize="22"
                  letterSpacing="12"
                  fontFamily="Georgia, serif"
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

                {/* Interactive Verified Destination Pins */}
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
                          fillOpacity="0.22"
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
                        fill={isActive ? "#FAF8F3" : "#F5EFE4"}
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

            {/* Spot Quick-Select Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {TAGHAZOUT_DESTINATIONS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={cn(
                    "border px-3 py-1.5 text-xs font-medium transition-colors",
                    selected.id === spot.id
                      ? "border-[#E9B65C] bg-[#E9B65C] font-bold text-[#17252B]"
                      : "border-[#FAF8F3]/20 text-[#F5EFE4]/85 hover:border-[#E9B65C]/60"
                  )}
                >
                  {tLoc(spot.localizedName, locale)}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Destination Editorial Card */}
          <div className="flex flex-col justify-between border border-[#17252B]/15 bg-[#FAF8F3] lg:col-span-5">
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={selected.image}
                  alt={tLoc(selected.localizedName, locale)}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 start-3">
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

              <div className="space-y-5 p-6 sm:p-8">
                <div>
                  <p className="eyebrow text-[#A44F2C]">
                    {selected.coordinates.lat.toFixed(4)}° N ·{" "}
                    {Math.abs(selected.coordinates.lng).toFixed(4)}° W
                  </p>
                  <h3 className="mt-1.5 font-editorial text-3xl font-medium text-[#17252B]">
                    {tLoc(selected.localizedName, locale)}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#46575E] sm:text-base">
                  {tLoc(selected.description, locale)}
                </p>

                <dl className="grid grid-cols-2 gap-4 border-y border-[#17252B]/10 py-5 text-xs">
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold text-[#123F49] uppercase">
                      <MapPin className="h-3.5 w-3.5 text-[#C66B43]" />
                      {t("distanceLabel")}
                    </dt>
                    <dd className="mt-1 text-[#17252B]">
                      {tLoc(selected.distanceFromTaghazout, locale)}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold text-[#123F49] uppercase">
                      <Navigation className="h-3.5 w-3.5 text-[#C66B43]" />
                      {t("driveLabel")}
                    </dt>
                    <dd className="mt-1 text-[#17252B]">{tLoc(selected.driveTime, locale)}</dd>
                  </div>

                  <div className="col-span-2">
                    <dt className="flex items-center gap-1.5 font-semibold text-[#123F49] uppercase">
                      <Waves className="h-3.5 w-3.5 text-[#C66B43]" />
                      {t("waveLabel")}
                    </dt>
                    <dd className="mt-1 text-[#17252B]">{tLoc(selected.waveType, locale)}</dd>
                  </div>

                  <div className="col-span-2">
                    <dt className="font-semibold text-[#123F49] uppercase">{t("levelLabel")}</dt>
                    <dd
                      className={cn(
                        "mt-1 font-medium",
                        selected.skillLevel === "advanced" ? "text-[#A44F2C]" : "text-[#17252B]"
                      )}
                    >
                      {tLoc(selected.skillGuidance, locale)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="border-t border-[#17252B]/10 bg-[#F5EFE4]/70 p-5 text-xs leading-relaxed text-[#46575E]">
              <p>{t("locationDisclaimer")}</p>
            </div>
          </div>
        </div>

        {/* Mandatory Surf Safety Guidance */}
        <div className="mt-8 flex items-start gap-3 border-s-4 border-[#C66B43] bg-[#FAF8F3] p-5 text-xs leading-relaxed text-[#17252B] sm:text-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C66B43]" aria-hidden="true" />
          <p>{t("safetyNote")}</p>
        </div>
      </div>
    </section>
  );
}
