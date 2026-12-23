import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale, LocalizedText } from "@/types/domain";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function tLoc(text: LocalizedText, locale: string): string {
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  return text[loc] || text.en;
}

export function isRtlLocale(locale: string): boolean {
  return locale === "ar";
}

export function formatLocalizedDate(dateStr: string, locale: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const tag = locale === "ar" ? "ar-MA" : locale === "fr" ? "fr-FR" : "en-US";
  return new Intl.DateTimeFormat(tag, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function generateReferenceCode(prefix: "TIT" | "INT" = "INT"): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${y}${m}-${rand}`;
}
