import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Compass, ShieldAlert, Sun, Waves } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_SERVICES } from "@/content/surf-and-packages";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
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
    pathname: "/surf",
    title: "Surf Club & School — OUAZZI SURF CLUB | Taghazout, Morocco",
    description:
      "Future surf lessons, intermediate coaching, advanced Taghazout surf guiding, and surfboard/wetsuit rentals at OUAZZI SURF CLUB.",
  });
}

export default async function SurfHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: "surfSection" });
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("headline")}
        subtitle={t("subtitle")}
        image="/images/surf-advanced-guiding.webp"
        imageAlt="Atlantic point break wave peeling past dark coastal cliffs near Taghazout"
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Surf Club" }]}
      />

      {/* Four Disciplines Editorial Grid */}
      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {SURF_SERVICES.map((svc) => (
              <article
                key={svc.id}
                className="flex flex-col overflow-hidden border border-[#FAF8F3]/15 bg-[#243239]"
              >
                <div className="editorial-image-wrap relative aspect-[16/10]">
                  <img
                    src={svc.image}
                    alt={tLoc(svc.title, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={svc.skillLevel} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-5 p-7">
                  <div className="space-y-3">
                    <p className="eyebrow text-[#E9B65C]">{tLoc(svc.sessionDuration, loc)}</p>
                    <h2 className="font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                      {tLoc(svc.title, loc)}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#9FAEB5]">
                      {tLoc(svc.details, loc)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#FAF8F3]/12 pt-4">
                    <span className="text-xs font-semibold text-[#E9B65C] uppercase">
                      {tCommon("pricingTba")}
                    </span>
                    <Link
                      href={svc.route}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E9B65C] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
                    >
                      <span>{tCommon("viewDetails")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Verified Taghazout Surf Seasons Reference */}
          <div className="mt-20 grid gap-6 border border-[#FAF8F3]/15 bg-[#123F49] p-8 text-[#FAF8F3] md:grid-cols-3 sm:p-10">
            <div className="space-y-2">
              <Waves className="h-6 w-6 text-[#E9B65C]" />
              <h3 className="font-display text-xl font-semibold uppercase">Peak Swell (Oct – Apr)</h3>
              <p className="text-sm leading-relaxed text-[#BAC9D1]">
                Consistent northwest Atlantic groundswells power Taghazout&apos;s right-hand points
                (1.5m–3.5m+). Water: 16°C–18°C (4/3 or 3/2 mm wetsuit).
              </p>
            </div>
            <div className="space-y-2">
              <Sun className="h-6 w-6 text-[#E9B65C]" />
              <h3 className="font-display text-xl font-semibold uppercase">Gentle Summer (May – Sep)</h3>
              <p className="text-sm leading-relaxed text-[#BAC9D1]">
                Milder swells ideal for first-time learners and cruising longboards along sandy
                beach breaks. Water: 19°C–21°C (3/2 mm or shorty).
              </p>
            </div>
            <div className="space-y-2">
              <Compass className="h-6 w-6 text-[#E9B65C]" />
              <h3 className="font-display text-xl font-semibold uppercase">Safety &amp; Transparency</h3>
              <p className="text-sm leading-relaxed text-[#BAC9D1]">
                Instructor profiles and operational safety procedures will be officially published
                ahead of opening. We never claim unverified certifications.
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 border-s-4 border-[#E9B65C] bg-[#243239] p-5 text-sm text-[#FAF8F3]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B65C]" />
            <p>{t("safetyReminder")}</p>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
