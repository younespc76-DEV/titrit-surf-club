import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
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
    pathname: "/admin",
    title: "Admin Dashboard — OUAZZI SURF CLUB",
    description: "Secure role-based operations portal for OUAZZI SURF CLUB staff.",
    noIndex: true,
  });
}

export default async function AdminPage({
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
        eyebrow="Administration · Protected Workspace"
        title="OUAZZI Operations Portal"
        subtitle="Role-based administration backed by Supabase Authentication, server-side authorization, and PostgreSQL Row Level Security."
        image="/images/cta-night-atlantic.webp"
        imageAlt="Starry night sky over Taghazout"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Admin" }]}
      />
      <section className="bg-[#17252B] py-16 text-[#FAF8F3] sm:py-24">
        <div className="px-4 sm:px-6 lg:px-8">
          <AdminDashboardClient />
        </div>
      </section>
    </>
  );
}
