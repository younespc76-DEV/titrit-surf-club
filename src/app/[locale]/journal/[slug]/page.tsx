import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getJournalBySlug, JOURNAL_ARTICLES } from "@/content/journal-and-faq";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { formatLocalizedDate, tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import type { Locale } from "@/types/domain";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  const article = getJournalBySlug(slug);
  if (!article) return {};
  return buildLocalizedMetadata({
    locale: loc,
    pathname: `/journal/${article.slug}`,
    title: `${tLoc(article.title, loc)} — OUAZZI SURF CLUB Journal`,
    description: tLoc(article.excerpt, loc),
    ogImage: article.coverImage,
  });
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);

  const article = getJournalBySlug(slug);
  if (!article) notFound();

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tLoc(article.title, loc),
    description: tLoc(article.excerpt, loc),
    datePublished: article.publishedAt,
    publisher: {
      "@type": "Organization",
      name: "OUAZZI SURF CLUB",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <PageHero
        eyebrow={tLoc(article.category, loc)}
        title={tLoc(article.title, loc)}
        subtitle={tLoc(article.excerpt, loc)}
        image={article.coverImage}
        imageAlt={tLoc(article.coverAlt, loc)}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/journal" },
          { label: tLoc(article.title, loc) },
        ]}
      />

      <article className="bg-[#17252B] py-16 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF8F3]/15 pb-6 text-xs text-[#9FAEB5]">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 font-semibold tracking-wider text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span>All Journal Guides</span>
            </Link>
            <div className="flex items-center gap-4">
              <time dateTime={article.publishedAt}>
                {formatLocalizedDate(article.publishedAt, loc)}
              </time>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readingTimeMinutes} min read
              </span>
            </div>
          </div>

          <div className="space-y-12">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#FAF8F3] uppercase sm:text-3xl">
                  {tLoc(sec.heading, loc)}
                </h2>
                {(sec.paragraphs[loc] || sec.paragraphs.en).map((p, pIdx) => (
                  <p key={pIdx} className="text-base leading-[1.85] text-[#BAC9D1] sm:text-lg">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {/* Key Takeaways Box */}
            <aside className="border-s-4 border-[#E9B65C] bg-[#243239] p-7">
              <h3 className="font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                Key Takeaways
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#BAC9D1]">
                {(article.takeaways[loc] || article.takeaways.en).map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>

        {/* Related Guides */}
        <div className="mx-auto mt-20 max-w-7xl border-t border-[#FAF8F3]/15 px-4 pt-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#FAF8F3] uppercase">
            Continue Reading
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/journal/${rel.slug}`}
                className="group border border-[#FAF8F3]/15 bg-[#243239] p-6 transition-colors hover:border-[#E9B65C]"
              >
                <p className="eyebrow text-[#E9B65C]">{tLoc(rel.category, loc)}</p>
                <p className="mt-2 font-display text-lg font-semibold text-[#FAF8F3] uppercase group-hover:text-[#E9B65C]">
                  {tLoc(rel.title, loc)}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#9FAEB5]">
                  {tLoc(rel.excerpt, loc)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
