import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, BedDouble, Calendar, Check, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ACCOMMODATIONS, getAccommodationBySlug } from "@/content/accommodations";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import { FaqAccordionSection } from "@/components/sections/FaqAccordionSection";
import type { Locale } from "@/types/domain";

export function generateStaticParams() {
  return ACCOMMODATIONS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  const room = getAccommodationBySlug(slug);
  if (!room) return {};
  return buildLocalizedMetadata({
    locale: loc,
    pathname: `/stay/${room.slug}`,
    title: `${tLoc(room.name, loc)} — OUAZZI SURF CLUB Taghazout`,
    description: tLoc(room.description, loc),
    ogImage: room.heroImage,
  });
}

export default async function StayDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);

  const room = getAccommodationBySlug(slug);
  if (!room) notFound();

  const tCommon = await getTranslations({ locale: loc, namespace: "common" });
  const tStay = await getTranslations({ locale: loc, namespace: "staySection" });
  const related = ACCOMMODATIONS.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={tLoc(room.guestCapacityLabel, loc)}
        title={tLoc(room.name, loc)}
        subtitle={tLoc(room.tagline, loc)}
        image={room.heroImage}
        imageAlt={tLoc(room.gallery[0]?.alt || room.name, loc)}
        badge={tCommon("conceptImageLabel")}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Stay", href: "/stay" },
          { label: tLoc(room.name, loc) },
        ]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Editorial Story & Gallery */}
          <div className="space-y-10 lg:col-span-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#E9B65C]">✦ {tStay("conceptDisclaimer")}</p>
              <p className="text-lg leading-relaxed text-[#FAF8F3]">{tLoc(room.description, loc)}</p>
              <p className="text-base leading-relaxed text-[#9FAEB5]">
                {tLoc(room.editorialStory, loc)}
              </p>
            </div>

            {/* Concept Image Gallery */}
            <div className="grid gap-6 sm:grid-cols-2">
              {room.gallery.map((img, i) => (
                <figure
                  key={`${img.src}-${i}`}
                  className="relative overflow-hidden border border-[#FAF8F3]/15 bg-[#243239]"
                >
                  <div className="aspect-[4/3]">
                    <img
                      src={img.src}
                      alt={tLoc(img.alt, loc)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={tCommon("conceptImageLabel")} />
                  </div>
                </figure>
              ))}
            </div>

            {/* Planned Amenities */}
            <div className="border-t border-[#FAF8F3]/15 pt-8">
              <h2 className="font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                Planned Space Features &amp; Amenities
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {(room.amenities[loc] || room.amenities.en).map((am) => (
                  <li
                    key={am}
                    className="flex items-center gap-3 border border-[#FAF8F3]/15 bg-[#243239] px-4 py-3 text-sm text-[#FAF8F3]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#E9B65C]" aria-hidden="true" />
                    <span>{am}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Pre-Launch Inquiry & Availability Status Panel */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 border border-[#FAF8F3]/15 bg-[#243239] p-7">
              <div className="space-y-2 border-b border-[#FAF8F3]/12 pb-5">
                <ConceptBadge label={tCommon("prelaunchBadge")} />
                <p className="pt-2 font-display text-2xl font-semibold text-[#FAF8F3]">
                  {tCommon("pricingTba")}
                </p>
                <p className="text-xs text-[#9FAEB5]">{tCommon("datesTba")}</p>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#E9B65C] uppercase">Configuration</dt>
                    <dd className="text-[#FAF8F3]">{tLoc(room.bedConfig, loc)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#E9B65C] uppercase">Capacity</dt>
                    <dd className="text-[#FAF8F3]">{tLoc(room.guestCapacityLabel, loc)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#E9B65C] uppercase">Availability</dt>
                    <dd className="text-[#9FAEB5]">
                      Live availability calendar opens once Taghazout property dates are finalized.
                    </dd>
                  </div>
                </div>
              </dl>

              <Link
                href={room.bookableUnit ? `/booking?stay=${room.slug}` : "/booking"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E9B65C] px-6 py-4 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
              >
                <span>{tCommon("registerInterest")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Accommodation Concepts */}
        <div className="mx-auto mt-20 max-w-7xl border-t border-[#FAF8F3]/15 px-4 pt-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#FAF8F3] uppercase">
            Explore Other Spaces
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/stay/${item.slug}`}
                className="group border border-[#FAF8F3]/15 bg-[#243239] transition-colors hover:border-[#E9B65C]"
              >
                <div className="editorial-image-wrap aspect-[4/3]">
                  <img
                    src={item.heroImage}
                    alt={tLoc(item.name, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <p className="font-display text-xl font-semibold text-[#FAF8F3] uppercase group-hover:text-[#E9B65C]">
                    {tLoc(item.name, loc)}
                  </p>
                  <p className="mt-1 text-xs text-[#9FAEB5]">{tLoc(item.tagline, loc)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionSection limit={4} />
    </>
  );
}
