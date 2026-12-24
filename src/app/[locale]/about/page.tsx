import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Compass, Heart, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { ConceptBadge } from "@/components/ui/BrandMarks";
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
    pathname: "/about",
    title: "Our Story & Amazigh Roots — TITRIT SURF CLUB (ⵜⵉⵜⵔⵉⵜ)",
    description:
      "Titrit means star in Tamazight. Learn the story, Moroccan and Amazigh heritage, values, and pre-launch vision behind TITRIT SURF CLUB in Taghazout, Morocco.",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow="About TITRIT · ⵜⵉⵜⵔⵉⵜ"
        title="Follow your star. Ride your wave."
        subtitle="Titrit means star in Tamazight — an Atlantic escape conceived in Taghazout with authentic Moroccan and Amazigh soul."
        image="/images/hero-coastline-sunset.webp"
        imageAlt="Taghazout coastal cliffs and fishing boats at sunset in Morocco"
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Brand Story Spread */}
      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-3 border-s-2 border-[#E9B65C] bg-[#243239] px-5 py-3">
              <span className="font-tifinagh text-2xl text-[#E9B65C]">ⵜⵉⵜⵔⵉⵜ</span>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FAF8F3] uppercase">
                Titrit · Star in Tamazight
              </span>
            </div>

            <h2 className="font-display text-4xl leading-tight font-bold text-[#FAF8F3] uppercase sm:text-5xl">
              Come for the waves.{" "}
              <span className="font-headline font-medium lowercase italic text-[#E9B65C] rtl:not-italic">
                Stay for the people.
              </span>
            </h2>

            <div className="space-y-5 text-base leading-[1.82] text-[#BAC9D1] sm:text-lg">
              <p className="font-medium text-[#FAF8F3]">
                Titrit means star in Tamazight. Inspired by our Amazigh roots and the wild beauty of
                Morocco&apos;s Atlantic coast, TITRIT SURF CLUB is a place to find your rhythm,
                discover new horizons and connect with people who share your love for the ocean.
              </p>
              <p>
                Whether you&apos;re catching your first wave, chasing the perfect swell or simply
                looking for a place to belong, your journey starts here. We believe a surf hostel
                should never feel like an anonymous hotel corridor—nor like an improvised crash
                pad. It should honor the architecture of Souss-Massa: sunlit lime plaster, solid
                Moroccan cedar, handwoven wool, and open skies where solo travelers, beginners,
                experienced surfers, and remote creatives gather around one table.
              </p>
              <p>
                Because TITRIT SURF CLUB is currently in development in Taghazout, we share our
                vision openly and honestly. Every interior visual on this website is clearly marked
                as an illustrative architectural concept, and confirmed opening dates, property
                details, team rosters, and nightly MAD tariffs will be published as soon as each
                milestone is officially secured.
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="editorial-image-wrap relative aspect-[3/4] border border-[#FAF8F3]/15">
              <img
                src="/images/brand-amazigh-coast.webp"
                alt="Handwoven Amazigh rug beside a cream surfboard against sunlit Moroccan plaster"
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 start-3">
                <ConceptBadge label={tCommon("conceptImageLabel")} />
              </div>
            </div>

            <div className="border border-[#FAF8F3]/15 bg-[#243239] p-6">
              <p className="eyebrow text-[#E9B65C]">Pre-Launch Honesty</p>
              <p className="mt-2 text-sm leading-relaxed text-[#9FAEB5]">
                Zero invented reviews. Zero unconfirmed opening dates. Zero fake room availability.
                Join our community today to follow real milestones from concept to opening day.
              </p>
              <Link
                href="/booking"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
              >
                <span>{tCommon("joinCommunity")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mx-auto mt-20 max-w-7xl border-t border-[#FAF8F3]/15 px-4 pt-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: "Amazigh & Moroccan Pride",
                body: "Celebrating Tamazight heritage, local craftspeople, Souss-Massa gastronomy, and generous Moroccan hospitality without clichés.",
              },
              {
                icon: Compass,
                title: "Respect for the Atlantic",
                body: "Reading swells honestly, matching every surfer to safe skill-appropriate breaks, and keeping our coastal footprint thoughtful.",
              },
              {
                icon: Heart,
                title: "Belonging Beyond Borders",
                body: "Welcoming solo backpackers, Moroccan residents, international travelers, couples, and remote workers under one warm roof.",
              },
            ].map((val) => (
              <div key={val.title} className="space-y-3 border border-[#FAF8F3]/15 bg-[#243239] p-7">
                <val.icon className="h-6 w-6 text-[#E9B65C]" />
                <h3 className="font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9FAEB5]">{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
