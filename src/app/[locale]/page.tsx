import { setRequestLocale } from "next-intl/server";
import { BrandIntroOverlay } from "@/components/animations/BrandIntroOverlay";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandIntroSection } from "@/components/sections/BrandIntroSection";
import { StayShowcaseSection } from "@/components/sections/StayShowcaseSection";
import { SurfExperienceSection } from "@/components/sections/SurfExperienceSection";
import { SurfboardSection } from "@/components/three/SurfboardSection";
import { PackagesShowcaseSection } from "@/components/sections/PackagesShowcaseSection";
import { LifestyleStorySection } from "@/components/sections/LifestyleStorySection";
import { ExploreTaghazoutSection } from "@/components/sections/ExploreTaghazoutSection";
import { GalleryMasonrySection } from "@/components/sections/GalleryMasonrySection";
import { ReviewsPlaceholderSection } from "@/components/sections/ReviewsPlaceholderSection";
import { FaqAccordionSection } from "@/components/sections/FaqAccordionSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* Section 1: Signature Star-to-Wave Opening Introduction (<2s, session-once) */}
      <BrandIntroOverlay />

      {/* Section 3: Cinematic Full-Screen Atlantic Hero */}
      <HeroSection />

      {/* Section 4: Brand Introduction & Amazigh Heritage */}
      <BrandIntroSection />

      {/* Section 5: Stay Accommodation Concepts */}
      <StayShowcaseSection />

      {/* Section 6: Surf Experience & Club Services */}
      <SurfExperienceSection />

      {/* Section 7: Interactive 3D OUAZZI Surfboard (Lazy-loaded + Static Fallback) */}
      <SurfboardSection />

      {/* Section 8: Configurable Surf Packages */}
      <PackagesShowcaseSection />

      {/* Section 9: Lifestyle & Community Storytelling */}
      <LifestyleStorySection />

      {/* Section 10: Explore Taghazout & Interactive Coast Map */}
      <ExploreTaghazoutSection compact />

      {/* Section 11: Masonry Visual Gallery + Lightbox */}
      <GalleryMasonrySection limit={9} />

      {/* Section 12: Community & Reviews (Strictly hidden until authentic reviews exist) */}
      <ReviewsPlaceholderSection reviews={[]} />

      {/* Section 13: Accessible Animated FAQ Accordion */}
      <FaqAccordionSection limit={6} />

      {/* Section 14: Sunset-to-Night Final Cinematic CTA */}
      <FinalCtaSection />
    </>
  );
}
