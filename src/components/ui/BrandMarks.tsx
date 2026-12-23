import { cn } from "@/lib/utils";

export function TitritStar({ className = "h-5 w-5", color = "#E9B65C" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path d="M20 2 Q21.5 18.5 38 20 Q21.5 21.5 20 38 Q18.5 21.5 2 20 Q18.5 18.5 20 2 Z" fill={color} />
    </svg>
  );
}

export function AmazighGeometricBorder({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("w-full overflow-hidden", className)}>
      <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="h-5 w-full">
        <pattern id="amazigh-tile" x="0" y="0" width="60" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 12 L15 2 L30 12 L15 22 Z" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <path d="M30 12 L45 2 L60 12 L45 22 Z" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <circle cx="15" cy="12" r="2" fill="#E9B65C" opacity="0.85" />
          <circle cx="45" cy="12" r="2" fill="#C66B43" opacity="0.85" />
        </pattern>
        <rect width="1200" height="24" fill="url(#amazigh-tile)" />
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
      ? "bg-[#FAF8F3]/90 text-[#17252B] border-[#17252B]/15"
      : tone === "terracotta"
        ? "bg-[#C66B43] text-[#FAF8F3] border-[#C66B43]"
        : "bg-[#17252B]/80 text-[#F5EFE4] border-[#E9B65C]/40";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur-xs",
        styles,
        className
      )}
    >
      <TitritStar className="h-2.5 w-2.5 shrink-0" color={tone === "terracotta" ? "#FAF8F3" : "#E9B65C"} />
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
          "eyebrow inline-flex items-center gap-2.5",
          theme === "dark" ? "text-[#E9B65C]" : "text-[#A44F2C]"
        )}
      >
        <TitritStar className="h-3.5 w-3.5" color={theme === "dark" ? "#E9B65C" : "#C66B43"} />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={cn(
          "font-editorial text-3xl leading-[1.08] font-medium tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]",
          theme === "dark" ? "text-[#FAF8F3]" : "text-[#17252B]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base leading-relaxed sm:text-lg",
            theme === "dark" ? "text-[#F5EFE4]/80" : "text-[#46575E]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
