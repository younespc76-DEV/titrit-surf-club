import { defineRouting } from "next-intl/routing";

const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export const routing = defineRouting({
  locales: ["en", "fr", "ar"],
  defaultLocale: "en",
  localePrefix: isStaticExport ? "always" : "as-needed",
});

export type AppLocale = (typeof routing.locales)[number];
