import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isPrelaunch } from "@/config/site";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { BookingWizard } from "@/components/booking/BookingWizard";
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
    pathname: "/booking",
    title: "Reservation Interest & Waitlist — TITRIT SURF CLUB Taghazout",
    description:
      "Register non-binding pre-launch reservation interest for TITRIT SURF CLUB in Taghazout, Morocco. Choose preferred dates, room concept, and surf goals.",
  });
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: "booking" });
  const prelaunch = isPrelaunch();

  return (
    <>
      <PageHero
        eyebrow={prelaunch ? t("eyebrowPrelaunch") : t("eyebrowLive")}
        title={prelaunch ? t("titlePrelaunch") : t("titleLive")}
        subtitle={
          prelaunch
            ? "Share your preferred Taghazout dates, room concept, and surf ambitions so we can notify you first when confirmed bookings open."
            : "Configure your Atlantic stay, surf coaching, and equipment directly with TITRIT SURF CLUB."
        }
        image="/images/stay-rooftop-terrace-concept.webp"
        imageAlt="Rooftop terrace overlooking the Atlantic Ocean in Taghazout"
        badge={prelaunch ? "Non-Binding Pre-Launch Inquiry" : "Direct Reservation"}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Booking" }]}
      />

      <section className="bg-[#17252B] py-16 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="mx-auto max-w-5xl border border-[#FAF8F3]/15 bg-[#243239] p-12 text-center text-sm text-[#9FAEB5]">
                Loading reservation flow...
              </div>
            }
          >
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </>
  );
}
