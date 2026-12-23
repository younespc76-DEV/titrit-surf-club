import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, BedDouble, Check, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ACCOMMODATIONS } from "@/content/accommodations";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import { FaqAccordionSection } from "@/components/sections/FaqAccordionSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import type { Locale } from "@/types/domain";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  return buildLocalizedMetadata({
    locale: loc,
    pathname: "/stay",
    title: "Stay Concepts — OUAZZI SURF CLUB | Surf Hostel Taghazout, Morocco",
    description:
      "Explore illustrative architectural accommodation concepts for OUAZZI SURF CLUB in Taghazout: cedar dormitories, private double rooms, twin rooms, premium suites, communal spaces, and rooftop terrace.",
  });
}

export default async function StayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "staySection" });
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  const bookableRooms = ACCOMMODATIONS.filter((a) => a.bookableUnit);
  const sharedSpaces = ACCOMMODATIONS.filter((a) => !a.bookableUnit);

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("headline")}
        subtitle={t("subtitle")}
        image="/images/stay-rooftop-terrace-concept.webp"
        imageAlt="Illustrative architectural concept of OUAZZI SURF CLUB rooftop terrace"
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Stay" }]}
      />

      {/* Transparency Banner */}
      <div className="border-b border-[#FAF8F3]/10 bg-[#243239] py-4">
        <div className="mx-auto max-w-7xl px-4 text-xs font-medium text-[#E9B65C] sm:px-6 lg:px-8">
          ✦ {t("conceptDisclaimer")} {tCommon("pricingTba")}.
        </div>
      </div>

      {/* Bookable Room Concepts */}
      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            {bookableRooms.map((room) => (
              <article
                key={room.slug}
                className="flex flex-col border border-[#FAF8F3]/15 bg-[#243239]"
              >
                <Link
                  href={`/stay/${room.slug}`}
                  className="editorial-image-wrap relative block aspect-[4/3]"
                >
                  <img
                    src={room.heroImage}
                    alt={tLoc(room.gallery[0]?.alt || room.name, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={tCommon("conceptImageLabel")} />
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between space-y-6 p-7">
                  <div className="space-y-3">
                    <p className="eyebrow text-[#E9B65C]">{tLoc(room.guestCapacityLabel, loc)}</p>
                    <h2 className="font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                      <Link href={`/stay/${room.slug}`} className="hover:text-[#E9B65C]">
                        {tLoc(room.name, loc)}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#9FAEB5]">
                      {tLoc(room.description, loc)}
                    </p>

                    <div className="flex flex-wrap gap-4 border-y border-[#FAF8F3]/12 py-3.5 text-xs text-[#FAF8F3]/90">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-4 w-4 text-[#E9B65C]" />
                        {tLoc(room.bedConfig, loc)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-[#E9B65C]" />
                        Max {room.maxGuests}
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 gap-1.5 pt-1 text-xs text-[#BAC9D1] sm:grid-cols-2">
                      {(room.amenities[loc] || room.amenities.en).slice(0, 4).map((am) => (
                        <li key={am} className="flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#E9B65C]" />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF8F3]/12 pt-5">
                    <span className="text-xs font-semibold text-[#E9B65C] uppercase">
                      {tCommon("pricingTba")}
                    </span>
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/stay/${room.slug}`}
                        className="text-xs font-bold tracking-[0.14em] text-[#FAF8F3] uppercase hover:text-[#E9B65C]"
                      >
                        {tCommon("viewDetails")}
                      </Link>
                      <Link
                        href={`/booking?stay=${room.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E9B65C] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
                      >
                        <span>{tCommon("registerInterest")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Shared Communal Spaces & Rooftop Terrace */}
          <div className="mt-20 space-y-8">
            <h2 className="font-display text-3xl font-bold text-[#FAF8F3] uppercase sm:text-4xl">
              Communal Spaces &amp;{" "}
              <span className="font-headline font-medium lowercase italic text-[#E9B65C] rtl:not-italic">
                rooftop terrace
              </span>
            </h2>
            <div className="grid gap-8 lg:grid-cols-2">
              {sharedSpaces.map((space) => (
                <article
                  key={space.slug}
                  className="overflow-hidden border border-[#FAF8F3]/15 bg-[#243239]"
                >
                  <Link
                    href={`/stay/${space.slug}`}
                    className="editorial-image-wrap relative block aspect-[16/9]"
                  >
                    <img
                      src={space.heroImage}
                      alt={tLoc(space.name, loc)}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 start-3">
                      <ConceptBadge label={tCommon("conceptImageLabel")} />
                    </div>
                  </Link>
                  <div className="space-y-3 p-7">
                    <h3 className="font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                      <Link href={`/stay/${space.slug}`} className="hover:text-[#E9B65C]">
                        {tLoc(space.name, loc)}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9FAEB5]">
                      {tLoc(space.description, loc)}
                    </p>
                    <Link
                      href={`/stay/${space.slug}`}
                      className="inline-flex items-center gap-1.5 pt-2 text-xs font-bold tracking-[0.14em] text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
                    >
                      <span>{tCommon("viewDetails")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordionSection limit={5} />
      <FinalCtaSection />
    </>
  );
}
