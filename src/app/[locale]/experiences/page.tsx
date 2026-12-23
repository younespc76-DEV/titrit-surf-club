import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LIFESTYLE_EXPERIENCES } from "@/content/explore-and-gallery";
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
    pathname: "/experiences",
    title: "Lifestyle & Experiences — OUAZZI SURF CLUB Taghazout",
    description:
      "Discover the planned daily rhythm at OUAZZI SURF CLUB: Moroccan rooftop breakfasts, mint tea rituals, community dinners, coastal yoga, Paradise Valley excursions, and Amazigh culture.",
  });
}

export default async function ExperiencesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: "lifestyleSection" });
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("headline")}
        subtitle={t("subtitle")}
        image="/images/lifestyle-moroccan-breakfast.webp"
        imageAlt="Traditional Moroccan rooftop breakfast with msemen and mint tea"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experiences" }]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            {LIFESTYLE_EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.id}
                className="grid overflow-hidden border border-[#FAF8F3]/15 bg-[#243239] sm:grid-cols-12"
              >
                <div className="editorial-image-wrap relative min-h-[220px] sm:col-span-5">
                  <img
                    src={exp.image}
                    alt={tLoc(exp.title, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge
                      label={
                        exp.isConcept ? tCommon("conceptImageLabel") : tCommon("realLocationLabel")
                      }
                      tone={exp.isConcept ? "dark" : "light"}
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center space-y-3 p-6 sm:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-[#E9B65C]">{tLoc(exp.category, loc)}</span>
                    <span className="font-headline text-xl italic text-[#E9B65C] rtl:not-italic">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                    {tLoc(exp.title, loc)}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#9FAEB5]">
                    {tLoc(exp.description, loc)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
