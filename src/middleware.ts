import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

/**
 * Edge Runtime middleware for next-intl multilingual routing (en / fr / ar RTL).
 * Next.js 16 explicitly retains `middleware.ts` for Edge-runtime middleware
 * (`proxy.ts` forces the Node.js runtime, which triggers a Windows CJS path
 * duplication bug in @netlify/plugin-nextjs v5.16.13 during Edge bundling).
 *
 * Netlify's Edge middleware wrapper sets `x-nf-next-middleware: skip` before
 * forwarding rewritten requests (e.g. `/` -> `/en` under `localePrefix: "as-needed"`)
 * to the Next.js server handler. Honoring that header prevents double-execution
 * (and a `/en` -> `/` 307 redirect loop) when running under local `netlify serve`.
 */
const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  if (request.headers.get("x-nf-next-middleware") === "skip") {
    return NextResponse.next();
  }
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|\\.netlify|_netlify|.*\\..*).*)"],
};
