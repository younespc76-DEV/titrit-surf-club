import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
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
    pathname: "/contact",
    title: "Contact — TITRIT SURF CLUB Taghazout, Morocco",
    description:
      "Reach out to the TITRIT SURF CLUB team regarding our upcoming Taghazout surf hostel, retreats, collaborations, or early access.",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: "contact" });
  const whatsappUrl = getWhatsAppUrl("Hello TITRIT SURF CLUB! I have a question.");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        image="/images/lifestyle-tea-culture.webp"
        imageAlt="Moroccan mint tea being poured in golden coastal light"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="space-y-4 border border-[#FAF8F3]/15 bg-[#123F49] p-8 text-[#FAF8F3]">
              <p className="eyebrow text-[#E9B65C]">TITRIT SURF CLUB · ⵜⵉⵜⵔⵉⵜ</p>
              <h2 className="font-display text-2xl font-bold uppercase">{t("channelsTitle")}</h2>
              <p className="text-sm leading-relaxed text-[#BAC9D1]">{t("channelsNote")}</p>

              <div className="space-y-3 border-t border-[#FAF8F3]/15 pt-5 text-sm">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                  <span>
                    {siteConfig.contact.confirmedAddress ||
                      "Taghazout, Souss-Massa, Morocco (Exact address announced prior to opening)"}
                  </span>
                </p>

                {siteConfig.contact.email && (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-3 text-[#E9B65C] hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                )}

                {siteConfig.contact.phone && (
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-center gap-3 text-[#FAF8F3] hover:text-[#E9B65C]"
                  >
                    <Phone className="h-4 w-4 text-[#E9B65C]" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-4 py-2.5 text-xs font-bold tracking-wider text-[#17252B] uppercase"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                )}

                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/25 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#FAF8F3] uppercase hover:border-[#E9B65C]"
                  >
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
