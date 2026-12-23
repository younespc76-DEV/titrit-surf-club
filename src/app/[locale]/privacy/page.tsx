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
    pathname: "/privacy",
    title: "Privacy Policy Template — OUAZZI SURF CLUB",
    description:
      "Draft privacy notice template aligned with Moroccan Law No. 09-08 (CNDP) and international privacy standards — pending formal legal review before launch.",
  });
}

export default async function PrivacyPage({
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
        title="Privacy Policy"
        subtitle="Prepared as a structured compliance template for OUAZZI SURF CLUB ahead of legal counsel review under Moroccan Law No. 09-08 (CNDP) and international regulations."
        image="/images/cta-night-atlantic.webp"
        imageAlt="Calm starry Atlantic horizon in Taghazout"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-[#17252B] py-16 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-[#BAC9D1] sm:px-6 sm:text-base">
          <div className="flex items-start gap-3 border-s-4 border-[#E9B65C] bg-[#243239] p-5 text-xs leading-relaxed text-[#FAF8F3] sm:text-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B65C]" />
            <p>
              <strong>Template Notice — Not Reviewed Legal Advice:</strong> This document is a
              pre-launch legal template. Before operating commercially or processing live guest
              bookings in Morocco, the business owner must have this policy reviewed by qualified
              Moroccan legal counsel and complete mandatory declarations/authorizations with the{" "}
              <strong>CNDP</strong> (Commission Nationale de contrôle de la protection des Données à
              caractère Personnel) under <strong>Law No. 09-08</strong>.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              1. Data Controller Identity
            </h2>
            <p>
              Legal entity name, Moroccan commercial registration (RC/ICE), confirmed Taghazout
              address, contact email, and CNDP declaration receipt number will be inserted here
              prior to official launch.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              2. Data Collected &amp; Minimization
            </h2>
            <p>
              During pre-launch mode, OUAZZI SURF CLUB collects only the information you voluntarily
              submit via Reservation Interest, Contact, or Newsletter forms (name, email, optional
              phone/WhatsApp, country, preferred stay preferences, and explicit marketing consent
              flag). No payment card information is collected or stored on this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              3. Lawful Basis, Consent &amp; Cookies
            </h2>
            <p>
              Marketing emails require explicit, unchecked opt-in consent. Analytics or third-party
              tracking scripts remain disabled unless an approved consent banner is configured in
              compliance with CNDP guidance and EU GDPR where applicable to European travelers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              4. Storage, Security &amp; Cross-Border Transfers
            </h2>
            <p>
              Submitted data is protected over HTTPS/TLS and stored in access-controlled PostgreSQL
              databases protected by Row Level Security. Any cloud hosting outside Morocco must be
              declared and authorized with the CNDP before live production launch.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
              5. Your Data Rights
            </h2>
            <p>
              Under Moroccan Law No. 09-08 (and GDPR where applicable), individuals have the right
              to request access, rectification, deletion, or objection regarding their personal data
              at any time via the official contact channel published before opening.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
