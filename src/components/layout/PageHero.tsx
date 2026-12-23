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
    <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-[#17252B] pt-28 pb-16 text-[#FAF8F3] sm:min-h-[60vh] sm:pb-20">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center opacity-75"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17252B] via-[#17252B]/55 to-[#17252B]/35"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#F5EFE4]/70">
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
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow inline-flex items-center gap-2 text-[#E9B65C]">
              <TitritStar className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </span>
            {badge && <ConceptBadge label={badge} />}
          </div>

          <h1 className="font-editorial text-4xl leading-[1.05] font-medium tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#F5EFE4]/85 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
