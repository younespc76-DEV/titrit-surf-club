import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LIFESTYLE_EXPERIENCES } from "@/content/explore-and-gallery";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { assetUrl } from "@/lib/assets";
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
    title: "Lifestyle & Experiences — TITRIT SURF CLUB Taghazout",
    description:
      "Discover the planned daily rhythm at TITRIT SURF CLUB: Moroccan rooftop breakfasts, mint tea rituals, community dinners, coastal yoga, Paradise Valley excursions, and Amazigh culture.",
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

      <section className="bg-[#F5EFE4] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            {LIFESTYLE_EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.id}
                className="grid overflow-hidden border border-[#17252B]/12 bg-[#FAF8F3] sm:grid-cols-12"
              >
                <div className="editorial-image-wrap relative min-h-[220px] sm:col-span-5">
                  <img
                    src={assetUrl(exp.image)}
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
                    <span className="eyebrow text-[#A44F2C]">{tLoc(exp.category, loc)}</span>
                    <span className="font-mono text-xs text-[#17252B]/40">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl font-medium text-[#17252B]">
                    {tLoc(exp.title, loc)}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#46575E]">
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
