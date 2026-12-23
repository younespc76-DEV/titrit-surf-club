import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Check, Clock, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_SERVICES } from "@/content/surf-and-packages";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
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
    pathname: "/surf/lessons",
    title: "Surf Lessons & Coaching — OUAZZI SURF CLUB Taghazout",
    description:
      "Beginner surf lessons and intermediate surf coaching planned in Taghazout, Morocco. Group and private formats tailored to your Atlantic progression.",
  });
}

export default async function SurfLessonsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  const beginner = SURF_SERVICES.find((s) => s.id === "beginner-lessons")!;
  const intermediate = SURF_SERVICES.find((s) => s.id === "intermediate-coaching")!;

  return (
    <>
      <PageHero
        eyebrow="Surf School · Progression Tracks"
        title="Beginner Lessons & Intermediate Coaching"
        subtitle="Patient, ocean-literate progression along Taghazout's forgiving sandy bays and clean right-hand walls — available in future group and private 1-on-1 formats."
        image="/images/surf-beginner-lessons.webp"
        imageAlt="Surfers heading into gentle morning Atlantic whitewater on a Moroccan beach"
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Surf Club", href: "/surf" },
          { label: "Lessons & Coaching" },
        ]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {[beginner, intermediate].map((track, idx) => (
            <div
              key={track.id}
              className="grid items-start gap-10 border-b border-[#FAF8F3]/15 pb-16 lg:grid-cols-12"
            >
              <div className={idx === 1 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                <div className="editorial-image-wrap aspect-[3/4] border border-[#FAF8F3]/15">
                  <img
                    src={track.image}
                    alt={tLoc(track.title, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className={idx === 1 ? "space-y-6 lg:order-1 lg:col-span-7" : "space-y-6 lg:col-span-7"}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-[#123F49] px-3 py-1 font-mono text-xs text-[#E9B65C]">
                    TRACK 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9B65C] uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    {tLoc(track.sessionDuration, loc)}
                  </span>
                </div>

                <h2 className="font-display text-3xl font-bold text-[#FAF8F3] uppercase sm:text-4xl">
                  {tLoc(track.title, loc)}
                </h2>
                <p className="text-base leading-relaxed text-[#9FAEB5]">
                  {tLoc(track.details, loc)}
                </p>

                <div className="grid gap-6 pt-2 sm:grid-cols-2">
                  <div className="border border-[#FAF8F3]/15 bg-[#243239] p-5">
                    <h3 className="eyebrow text-[#E9B65C]">What You Focus On</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/90">
                      {(track.whatToExpect[loc] || track.whatToExpect.en).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#E9B65C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#FAF8F3]/15 bg-[#243239] p-5">
                    <h3 className="eyebrow text-[#E9B65C]">Planned Equipment &amp; Format</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/90">
                      {(track.equipmentIncluded[loc] || track.equipmentIncluded.en).map((eq) => (
                        <li key={eq} className="flex items-start gap-2">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#E9B65C]" />
                          <span>{eq}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-[#FAF8F3]/12 pt-3 text-xs font-semibold text-[#E9B65C]">
                      Group &amp; Private 1-on-1 · {tCommon("pricingTba")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#9FAEB5]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                  <p>{tLoc(track.safetyNote, loc)}</p>
                </div>

                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
                >
                  <span>{tCommon("registerInterest")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
