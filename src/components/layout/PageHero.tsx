import { Link } from "@/i18n/navigation";
import { assetUrl } from "@/lib/assets";
import { ConceptBadge, TitritStar } from "@/components/ui/BrandMarks";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  badge?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  badge,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-[#17252B] pt-32 pb-16 text-[#FAF8F3] sm:min-h-[60vh] sm:pb-20">
      <div className="absolute inset-0">
        <img
          src={assetUrl(image)}
          alt={imageAlt}
          className="h-full w-full object-cover object-center opacity-75"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#17252B]/80 via-[#17252B]/50 to-[#17252B]/95"
        />
      </div>

      {/* Concept A Star Watermark */}
      <TitritStar
        className="pointer-events-none absolute end-10 top-24 h-44 w-44 text-[#E9B65C] opacity-15"
        color="#E9B65C"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#9FAEB5] uppercase"
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#E9B65C]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#E9B65C]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow inline-flex items-center gap-2 text-[#E9B65C]">
              <TitritStar className="h-3.5 w-3.5" color="#E9B65C" />
              <span>{eyebrow}</span>
            </span>
            {badge && <ConceptBadge label={badge} />}
          </div>

          <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] uppercase sm:text-6xl lg:text-[4.5rem]">
            {title}
          </h1>

          <p className="max-w-2xl font-headline text-xl italic leading-relaxed text-[#FAF8F3]/90 sm:text-2xl rtl:not-italic">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
