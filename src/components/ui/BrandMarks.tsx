import { cn } from "@/lib/utils";

export function OuazziStar({
  className = "h-5 w-5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <path
        fill={color}
        d="M50 0 C53 35 65 47 100 50 C65 53 53 65 50 100 C47 65 35 53 0 50 C35 47 47 35 50 0 Z"
      />
    </svg>
  );
}

export function OuazziEmblemMark({
  className = "h-10 w-10",
  waveColor = "#FAF8F3",
}: {
  className?: string;
  waveColor?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M24 3 C25.5 18 30 22.5 45 24 C30 25.5 25.5 30 24 45 C22.5 30 18 25.5 3 24 C18 22.5 22.5 18 24 3 Z"
        fill="#E9B65C"
      />
      <path
        d="M8 38 C14 34 18 40 24 37 C30 34 34 40 40 37"
        stroke={waveColor}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AmazighGeometricBorder({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("w-full overflow-hidden", className)}>
      <svg viewBox="0 0 1200 20" preserveAspectRatio="none" className="h-4 w-full">
        <pattern id="amazigh-tile-a" x="0" y="0" width="64" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 10 L16 2 L32 10 L16 18 Z" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />
          <path d="M32 10 L48 2 L64 10 L48 18 Z" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />
          <circle cx="16" cy="10" r="1.8" fill="#E9B65C" opacity="0.85" />
          <circle cx="48" cy="10" r="1.8" fill="#C66B43" opacity="0.85" />
        </pattern>
        <rect width="1200" height="20" fill="url(#amazigh-tile-a)" />
      </svg>
    </div>
  );
}

export function WaveDivider({
  fill = "#F5EFE4",
  bg = "transparent",
  flip = false,
}: {
  fill?: string;
  bg?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: bg }}
      className={cn("w-full overflow-hidden leading-none", flip && "rotate-180")}
    >
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-10 w-full sm:h-14">
        <path
          d="M0 36 C240 4, 480 68, 720 36 C960 4, 1200 64, 1440 28 L1440 72 L0 72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function ConceptBadge({
  label,
  tone = "dark",
  className,
}: {
  label: string;
  tone?: "dark" | "light" | "terracotta";
  className?: string;
}) {
  const styles =
    tone === "light"
      ? "bg-[#FAF8F3]/95 text-[#17252B] border-[#CBC6BC]"
      : tone === "terracotta"
        ? "bg-[#974722] text-[#FAF8F3] border-[#974722]"
        : "bg-[#17252B]/85 text-[#FAF8F3] border-[#FAF8F3]/20";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase backdrop-blur-xs",
        styles,
        className
      )}
    >
      <OuazziStar
        className="h-2.5 w-2.5 shrink-0"
        color={tone === "terracotta" ? "#FAF8F3" : "#E9B65C"}
      />
      <span>{label}</span>
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  theme = "light",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "eyebrow inline-flex items-center gap-2",
          theme === "dark" ? "text-[#E9B65C]" : "text-[#974722]"
        )}
      >
        <OuazziStar className="h-3.5 w-3.5" color={theme === "dark" ? "#E9B65C" : "#974722"} />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={cn(
          "font-display text-3xl leading-[0.98] font-bold tracking-[-0.025em] uppercase sm:text-5xl lg:text-[4.25rem]",
          theme === "dark" ? "text-[#FAF8F3]" : "text-[#17252B]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base leading-relaxed sm:text-lg",
            theme === "dark" ? "text-[#9FAEB5]" : "text-[#49473F]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
