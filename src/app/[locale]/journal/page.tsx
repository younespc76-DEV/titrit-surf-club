import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { JOURNAL_ARTICLES } from "@/content/journal-and-faq";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { assetUrl } from "@/lib/assets";
import { formatLocalizedDate, tLoc } from "@/lib/utils";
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
    pathname: "/journal",
    title: "Atlantic Journal — Taghazout Surf & Travel Guides | TITRIT SURF CLUB",
    description:
      "Fact-checked guides to surfing in Taghazout, packing for Morocco, Amazigh heritage, choosing your first surfboard, and planning an Atlantic coast holiday.",
  });
}

export default async function JournalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);

  return (
    <>
      <PageHero
        eyebrow="Editorial Journal · Taghazout & Morocco"
        title="Stories & guides from the Atlantic."
        subtitle="Practical surf planning, verified regional knowledge, and reflections on Amazigh culture around Taghazout and Souss-Massa."
        image="/images/explore-paradise-valley.webp"
        imageAlt="Paradise Valley oasis canyon pools near Taghazout, Morocco"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />

      <section className="bg-[#F5EFE4] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col border border-[#17252B]/12 bg-[#FAF8F3]"
              >
                <Link
                  href={`/journal/${article.slug}`}
                  className="editorial-image-wrap block aspect-[16/10]"
                >
                  <img
                    src={assetUrl(article.coverImage)}
                    alt={tLoc(article.coverAlt, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#A44F2C]">
                      <span className="eyebrow">{tLoc(article.category, loc)}</span>
                      <span className="inline-flex items-center gap-1 text-[#46575E]">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readingTimeMinutes} min
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl leading-snug font-medium text-[#17252B] group-hover:text-[#123F49]">
                      <Link href={`/journal/${article.slug}`}>{tLoc(article.title, loc)}</Link>
                    </h2>

                    <p className="text-sm leading-relaxed text-[#46575E]">
                      {tLoc(article.excerpt, loc)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#17252B]/10 pt-4 text-xs">
                    <time dateTime={article.publishedAt} className="text-[#46575E]">
                      {formatLocalizedDate(article.publishedAt, loc)}
                    </time>
                    <Link
                      href={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1 font-bold tracking-[0.14em] text-[#123F49] uppercase group-hover:text-[#A44F2C]"
                    >
                      <span>Read</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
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
