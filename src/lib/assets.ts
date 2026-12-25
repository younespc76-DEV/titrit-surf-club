const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/**
 * Prefixes public static asset paths (`/images/...`, `/videos/...`, `/models/...`, `/branding/...`)
 * with `NEXT_PUBLIC_BASE_PATH` when deployed under a subpath such as GitHub Pages
 * (`/titrit-surf-club`). Resolves to an unchanged root-relative path on root hosts
 * (Netlify, Vercel, Ubuntu, localhost).
 */
export function assetUrl(path: string): string {
  if (
    !path ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export function isStaticExport(): boolean {
  return process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
}
