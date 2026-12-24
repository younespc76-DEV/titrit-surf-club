import { Link } from "@/i18n/navigation";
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

/**
 * Concept 2 (Midnight Atlantic) — Centered Nocturnal Sub-Page Hero with Celestial Axis Line
 */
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
    <section className="relative flex min-h-[54vh] items-center justify-center overflow-hidden bg-[#17252B] pt-32 pb-16 text-center text-[#FAF8F3] sm:min-h-[58vh] sm:pb-20">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center opacity-55"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#17252B]/90 via-[#17252B]/65 to-[#17252B]"
        />
      </div>

      {/* Concept 2 Celestial Axis Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#E9B65C]/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-8 lg:px-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9FAEB5] uppercase"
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

        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="eyebrow inline-flex items-center gap-2 text-[#E9B65C]">
              <TitritStar className="h-3.5 w-3.5" color="#E9B65C" />
              <span>{eyebrow}</span>
            </span>
            {badge && <ConceptBadge label={badge} />}
          </div>

          <h1 className="font-headline text-4xl leading-[1.06] font-medium italic text-[#FAF8F3] sm:text-6xl lg:text-[4.5rem] rtl:not-italic">
            {title}
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#9FAEB5] sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
