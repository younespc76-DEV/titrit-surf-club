import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/app/layout";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { buildLocalizedMetadata, buildOrganizationJsonLd } from "@/lib/seo/metadata";
import { assetUrl } from "@/lib/assets";
import type { Locale } from "@/types/domain";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#17252B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = hasLocale(routing.locales, locale) ? locale : "en";
  const t = await getTranslations({ locale: loc, namespace: "meta" });

  return {
    ...buildLocalizedMetadata({
      locale: loc,
      pathname: "/",
      title: t("siteTitle"),
      description: t("siteDescription"),
    }),
    icons: {
      icon: [
        { url: assetUrl("/branding/favicon.svg"), type: "image/svg+xml" },
        { url: assetUrl("/branding/favicon.ico"), sizes: "any" },
      ],
      apple: assetUrl("/branding/apple-touch-icon.png"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const dir = locale === "ar" ? "rtl" : "ltr";
  const jsonLd = buildOrganizationJsonLd();

  return (
    <html lang={locale} dir={dir} className={fontVariables}>
      <body className="min-h-screen bg-[#F5EFE4] text-[#17252B] antialiased selection:bg-[#E9B65C]/40 selection:text-[#17252B]">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[200] focus:bg-[#17252B] focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:tracking-widest focus:text-[#E9B65C] focus:uppercase"
          >
            {tCommon("skipToContent")}
          </a>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />

          <SmoothScrollProvider>
            <SiteHeader />
            <main id="main-content" className="min-h-screen">
              {children}
            </main>
            <SiteFooter />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
