import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AlertTriangle } from "lucide-react";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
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
    pathname: "/terms",
    title: "Terms & Conditions Template — OUAZZI SURF CLUB",
    description:
      "Draft pre-launch and future hospitality terms template for OUAZZI SURF CLUB — pending formal legal review before commercial launch.",
  });
}

export default async function TermsPage({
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
        eyebrow="Legal Template · Pre-Launch Review Required"
        title="Terms & Conditions"
        subtitle="Structured pre-launch and future hospitality terms template for OUAZZI SURF CLUB — to be reviewed and finalized by qualified legal counsel before commercial operations."
        image="/images/cta-night-atlantic.webp"
        imageAlt="Starry Atlantic night sky over Taghazout"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <section className="bg-[#17252B] py-16 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-[#BAC9D1] sm:px-6 sm:text-base">
          <div className="flex items-start gap-3 border-s-4 border-[#E9B65C] bg-[#243239] p-5 text-xs leading-relaxed text-[#FAF8F3] sm:text-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B65C]" />
            <p>
              <strong>Template Notice — Not Reviewed Legal Advice:</strong> These terms are a draft
              template provided for project preparation only. Final commercial hospitality,
              cancellation, refund, and surf activity waiver terms must be reviewed and approved by
              qualified Moroccan legal counsel before activating Live Mode.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              1. Pre-Launch Project Status
            </h2>
            <p>
              While <code className="text-[#E9B65C]">SITE_MODE</code> is set to{" "}
              <code className="text-[#E9B65C]">prelaunch</code>, OUAZZI SURF CLUB is an upcoming
              hospitality project. Accommodation visuals, surf packages, and descriptions are
              illustrative concepts subject to refinement prior to opening. Submitting a Reservation
              Interest form creates no legally binding reservation or payment obligation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              2. Future Bookings, Currency &amp; Cancellations
            </h2>
            <p>
              Once operational, confirmed stays will be priced in Moroccan Dirhams (MAD). Official
              deposit schedules, check-in/check-out times, cancellation windows, and refund rules
              will be published here prior to opening live reservations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              3. Surfing &amp; Ocean Risk Acknowledgment
            </h2>
            <p>
              Ocean surfing involves inherent natural risks including changing tides, currents,
              reefs, and Atlantic swell conditions. Future guests participating in surf lessons,
              rentals, or guiding are advised to maintain personal travel and water-sports medical
              insurance and follow local ocean safety guidance.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              4. Intellectual Property
            </h2>
            <p>
              The proposed OUAZZI SURF CLUB identity, original 3D models, custom copy, and website
              design are proprietary project assets pending final owner approval and trademark
              registration. Third-party Creative Commons destination photographs retain their
              respective attributions documented in <code className="text-[#E9B65C]">ASSETS.md</code>.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
