"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Info,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ACCOMMODATIONS } from "@/content/accommodations";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { isPrelaunch } from "@/config/site";
import { assetUrl, isStaticExport } from "@/lib/assets";
import { calculateNights, cn, generateReferenceCode, tLoc } from "@/lib/utils";
import { ConceptBadge, TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

const OPTIONAL_ACTIVITY_OPTIONS = [
  { id: "paradise-valley", label: { en: "Paradise Valley Excursion", fr: "Excursion Vallée du Paradis", ar: "رحلة وادي الجنة" } },
  { id: "sunset-yoga", label: { en: "Rooftop Sunset Yoga", fr: "Yoga Coucher de Soleil", ar: "يوغا الغروب على السطح" } },
  { id: "imsouane-trip", label: { en: "Imsouane Full-Day Surf Mission", fr: "Journée Surf à Imsouane", ar: "رحلة سورف ليوم كامل إلى إمسوان" } },
  { id: "airport-transfer", label: { en: "Agadir Airport Transfer (AGA)", fr: "Transfert Aéroport Agadir (AGA)", ar: "نقل مطار أكادير المسيرة" } },
  { id: "board-rental", label: { en: "Extra Surfboard / Wetsuit Rental", fr: "Location Planche / Combinaison", ar: "تأجير لوح أو بدلة إضافية" } },
];

function defaultDateOffset(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().slice(0, 10);
}

export function BookingWizard() {
  const t = useTranslations("booking");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const searchParams = useSearchParams();
  const prelaunch = isPrelaunch();

  const bookableRooms = useMemo(() => ACCOMMODATIONS.filter((a) => a.bookableUnit), []);

  const initialStay = searchParams.get("stay");
  const initialPkg = searchParams.get("package");

  const [step, setStep] = useState<number>(1);
  const [checkIn, setCheckIn] = useState<string>(() => defaultDateOffset(30));
  const [checkOut, setCheckOut] = useState<string>(() => defaultDateOffset(37));
  const [flexibleDates, setFlexibleDates] = useState<boolean>(true);
  const [accommodationSlug, setAccommodationSlug] = useState<string>(
    bookableRooms.some((r) => r.slug === initialStay)
      ? (initialStay as string)
      : bookableRooms[0]!.slug
  );
  const [guestCount, setGuestCount] = useState<number>(1);
  const [surfExperience, setSurfExperience] = useState<
    "first-time" | "beginner" | "intermediate" | "advanced"
  >("beginner");
  const [packageSlug, setPackageSlug] = useState<string>(
    SURF_PACKAGES.some((p) => p.slug === initialPkg) ? (initialPkg as string) : ""
  );
  const [optionalActivities, setOptionalActivities] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [availabilityNote, setAvailabilityNote] = useState<string | null>(() =>
    isStaticExport()
      ? "Live room availability and confirmed MAD rates will be activated once TITRIT SURF CLUB opens."
      : null
  );
  const [result, setResult] = useState<{
    referenceCode: string;
    persisted: boolean;
    backendConfigured: boolean;
    message: string;
  } | null>(null);

  const selectedRoom =
    bookableRooms.find((r) => r.slug === accommodationSlug) || bookableRooms[0]!;
  const selectedPackage = SURF_PACKAGES.find((p) => p.slug === packageSlug) || null;
  const nights = calculateNights(checkIn, checkOut);

  const selectAccommodationRoom = (slug: string) => {
    setAccommodationSlug(slug);
    const nextRoom = bookableRooms.find((r) => r.slug === slug);
    if (nextRoom && guestCount > nextRoom.maxGuests) {
      setGuestCount(nextRoom.maxGuests);
    }
  };

  // Query server availability route when reaching review step 7
  useEffect(() => {
    if (step !== 7 || nights <= 0 || isStaticExport()) return;
    const ctrl = new AbortController();
    fetch(
      `/api/availability?checkIn=${encodeURIComponent(checkIn)}&checkOut=${encodeURIComponent(checkOut)}&accommodationSlug=${encodeURIComponent(accommodationSlug)}&guestCount=${guestCount}`,
      { signal: ctrl.signal }
    )
      .then((r) => r.json())
      .then((json) => {
        if (json.message) setAvailabilityNote(json.message);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [step, checkIn, checkOut, accommodationSlug, guestCount, nights]);

  const toggleActivity = (id: string) => {
    setOptionalActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const validateCurrentStep = (): boolean => {
    setErrorMsg("");
    if (step === 1) {
      if (!checkIn || !checkOut || nights <= 0) {
        setErrorMsg("Please select a valid check-in and check-out date (check-out after check-in).");
        return false;
      }
      if (nights > 90) {
        setErrorMsg("For stays longer than 90 nights, please reach out via our Contact page.");
        return false;
      }
    }
    if (step === 3) {
      if (guestCount < 1 || guestCount > selectedRoom.maxGuests) {
        setErrorMsg(`Selected accommodation supports between 1 and ${selectedRoom.maxGuests} guests.`);
        return false;
      }
    }
    if (step === 6) {
      if (fullName.trim().length < 2) {
        setErrorMsg("Please enter your full name.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg("Please enter a valid email address.");
        return false;
      }
      if (phone.trim().length < 6) {
        setErrorMsg("Please provide a phone or WhatsApp number.");
        return false;
      }
      if (country.trim().length < 2) {
        setErrorMsg("Please enter your country of residence.");
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(7, s + 1));
  };

  const prevStep = () => {
    setErrorMsg("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    setErrorMsg("");
    setSubmitting(true);
    try {
      if (isStaticExport()) {
        if (honeypot.trim().length > 0) {
          setErrorMsg("Submission blocked.");
          setSubmitting(false);
          return;
        }
        const referenceCode = generateReferenceCode("INT");
        setResult({
          referenceCode,
          persisted: false,
          backendConfigured: false,
          message:
            "Reservation interest validated in static GitHub Pages preview mode. No database record or confirmed booking was created.",
        });
        setStep(8);
        return;
      }

      const endpoint = prelaunch ? "/api/interest" : "/api/booking";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkIn,
          checkOut,
          flexibleDates,
          accommodationSlug,
          guestCount,
          packageSlug: packageSlug || null,
          optionalActivities,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          country: country.trim(),
          surfExperience,
          specialRequests: specialRequests.trim(),
          marketingConsent,
          locale,
          utmSource: searchParams.get("utm_source") || undefined,
          utmMedium: searchParams.get("utm_medium") || undefined,
          utmCampaign: searchParams.get("utm_campaign") || undefined,
          website: honeypot,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.message || "Please verify your details and try again.");
        setSubmitting(false);
        return;
      }

      setResult({
        referenceCode: json.referenceCode,
        persisted: Boolean(json.persisted),
        backendConfigured: json.backendConfigured !== false,
        message: json.message || "",
      });
      setStep(8);
    } catch {
      setErrorMsg("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepNumbers = [1, 2, 3, 4, 5, 6, 7, 8] as const;

  return (
    <div className="mx-auto max-w-5xl">
      {/* Mandatory Pre-Launch Honesty Banner */}
      {prelaunch && (
        <div className="mb-8 flex items-start gap-3 border-s-4 border-[#E9B65C] bg-[#17252B] p-5 text-sm leading-relaxed text-[#FAF8F3]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B65C]" aria-hidden="true" />
          <p>{t("bannerPrelaunch")}</p>
        </div>
      )}

      {/* 8-Step Progress Indicator */}
      <nav aria-label="Booking progress" className="mb-8 overflow-x-auto pb-2">
        <ol className="flex min-w-[640px] items-center justify-between gap-2">
          {stepNumbers.map((num) => {
            const isCurrent = step === num;
            const isDone = step > num;
            return (
              <li key={num} className="flex flex-1 flex-col items-center gap-1.5 text-center">
                <button
                  type="button"
                  disabled={num > step || step === 8}
                  onClick={() => num < step && setStep(num)}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center border text-xs font-bold transition-colors",
                    isCurrent
                      ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                      : isDone
                        ? "border-[#C66B43] bg-[#C66B43] text-[#FAF8F3]"
                        : "border-[#17252B]/20 bg-[#FAF8F3] text-[#46575E]"
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" /> : num}
                </button>
                <span
                  className={cn(
                    "text-[10px] font-semibold tracking-wider uppercase",
                    isCurrent ? "text-[#123F49]" : "text-[#46575E]"
                  )}
                >
                  {t(`steps.${num}`)}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Step Card */}
      <div className="border border-[#17252B]/14 bg-[#FAF8F3] p-6 sm:p-10">
        {errorMsg && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 border border-[#C66B43] bg-[#C66B43]/10 p-4 text-sm text-[#8F3D1B]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* STEP 1: Dates */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">
              1. {t("steps.1")}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="booking-checkin" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("checkIn")} *
                </label>
                <input
                  id="booking-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm text-[#17252B]"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="booking-checkout" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("checkOut")} *
                </label>
                <input
                  id="booking-checkout"
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm text-[#17252B]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#17252B]/10 pt-5">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#17252B]">
                <input
                  type="checkbox"
                  checked={flexibleDates}
                  onChange={(e) => setFlexibleDates(e.target.checked)}
                  className="h-4 w-4 accent-[#123F49]"
                />
                <span>{t("flexibleDates")}</span>
              </label>

              <span className="inline-flex items-center gap-2 bg-[#F5EFE4] px-4 py-2 text-xs font-bold text-[#123F49]">
                <Calendar className="h-4 w-4 text-[#C66B43]" />
                {nights > 0 ? `${nights} ${t("nightsLabel")}` : "Invalid range"}
              </span>
            </div>
          </div>
        )}

        {/* STEP 2: Accommodation */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">
              2. {t("selectAccommodation")}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {bookableRooms.map((room) => {
                const active = room.slug === accommodationSlug;
                return (
                  <button
                    key={room.slug}
                    type="button"
                    onClick={() => selectAccommodationRoom(room.slug)}
                    className={cn(
                      "flex flex-col overflow-hidden border text-start transition-all",
                      active
                        ? "border-[#123F49] ring-2 ring-[#123F49]"
                        : "border-[#17252B]/15 hover:border-[#C66B43]"
                    )}
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <img
                        src={assetUrl(room.heroImage)}
                        alt={tLoc(room.name, locale)}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute top-2.5 start-2.5">
                        <ConceptBadge label={tCommon("conceptImageLabel")} />
                      </div>
                    </div>
                    <div className="space-y-1.5 p-4">
                      <p className="font-editorial text-xl font-medium text-[#17252B]">
                        {tLoc(room.name, locale)}
                      </p>
                      <p className="text-xs text-[#46575E]">{tLoc(room.bedConfig, locale)}</p>
                      <p className="text-xs font-semibold text-[#123F49]">
                        Max {room.maxGuests} · {tCommon("pricingTba")}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Guests & Surf Level */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">
              3. {t("guestCount")} &amp; {t("surfExperience")}
            </h2>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="booking-guests" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("guestCount")} (Max {selectedRoom.maxGuests} for {tLoc(selectedRoom.name, locale)})
                </label>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-[#C66B43]" />
                  <input
                    id="booking-guests"
                    type="number"
                    min={1}
                    max={selectedRoom.maxGuests}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                    className="w-28 border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm font-semibold text-[#17252B]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="booking-surf-exp" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("surfExperience")}
                </label>
                <select
                  id="booking-surf-exp"
                  value={surfExperience}
                  onChange={(e) =>
                    setSurfExperience(
                      e.target.value as "first-time" | "beginner" | "intermediate" | "advanced"
                    )
                  }
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm text-[#17252B]"
                >
                  <option value="first-time">{t("experienceLevels.first-time")}</option>
                  <option value="beginner">{t("experienceLevels.beginner")}</option>
                  <option value="intermediate">{t("experienceLevels.intermediate")}</option>
                  <option value="advanced">{t("experienceLevels.advanced")}</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Surf Package */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">
              4. {t("selectPackage")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPackageSlug("")}
                className={cn(
                  "border p-5 text-start transition-colors",
                  packageSlug === ""
                    ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                    : "border-[#17252B]/15 bg-[#F5EFE4]/50 text-[#17252B]"
                )}
              >
                <p className="font-editorial text-xl">{t("noPackage")}</p>
                <p className="mt-1 text-xs opacity-80">Accommodation concept interest only</p>
              </button>

              {SURF_PACKAGES.map((pkg) => {
                const active = pkg.slug === packageSlug;
                return (
                  <button
                    key={pkg.slug}
                    type="button"
                    onClick={() => setPackageSlug(pkg.slug)}
                    className={cn(
                      "border p-5 text-start transition-colors",
                      active
                        ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                        : "border-[#17252B]/15 bg-[#F5EFE4]/50 text-[#17252B] hover:border-[#C66B43]"
                    )}
                  >
                    <p className="text-[10px] font-bold tracking-widest uppercase opacity-80">
                      {tLoc(pkg.durationLabel, locale)}
                    </p>
                    <p className="mt-1 font-editorial text-xl">{tLoc(pkg.name, locale)}</p>
                    <p className="mt-1 text-xs opacity-80">{tLoc(pkg.subtitle, locale)}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Optional Activities */}
        {step === 5 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">
              5. {t("optionalActivities")}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {OPTIONAL_ACTIVITY_OPTIONS.map((act) => {
                const checked = optionalActivities.includes(act.id);
                return (
                  <label
                    key={act.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 border p-4 transition-colors",
                      checked
                        ? "border-[#123F49] bg-[#123F49]/8"
                        : "border-[#17252B]/15 bg-[#F5EFE4]/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleActivity(act.id)}
                      className="h-4 w-4 accent-[#123F49]"
                    />
                    <span className="text-sm font-medium text-[#17252B]">
                      {tLoc(act.label, locale)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 6: Customer Information */}
        {step === 6 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">
              6. {t("steps.6")}
            </h2>
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="guest-name" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("fullName")} *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="guest-email" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("email")} *
                </label>
                <input
                  id="guest-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="guest-phone" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("phone")} *
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="guest-country" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                  {t("country")} *
                </label>
                <input
                  id="guest-country"
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="guest-requests" className="block text-xs font-bold tracking-wider text-[#123F49] uppercase">
                {t("specialRequests")}
              </label>
              <textarea
                id="guest-requests"
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full border border-[#17252B]/20 bg-[#F5EFE4]/50 px-4 py-3 text-sm"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#46575E]">
              <input
                type="checkbox"
                checked={marketingConsent}
                onChange={(e) => setMarketingConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#123F49]"
              />
              <span>{t("marketingConsent")}</span>
            </label>
          </div>
        )}

        {/* STEP 7: Review Summary */}
        {step === 7 && (
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl text-[#17252B]">7. {t("reviewTitle")}</h2>

            <dl className="grid gap-4 border border-[#17252B]/12 bg-[#F5EFE4] p-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold text-[#123F49] uppercase">Dates</dt>
                <dd className="mt-1 font-medium text-[#17252B]">
                  {checkIn} → {checkOut} ({nights} {t("nightsLabel")})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#123F49] uppercase">Accommodation Concept</dt>
                <dd className="mt-1 font-medium text-[#17252B]">{tLoc(selectedRoom.name, locale)}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#123F49] uppercase">Guests &amp; Level</dt>
                <dd className="mt-1 font-medium text-[#17252B]">
                  {guestCount} · {t(`experienceLevels.${surfExperience}`)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#123F49] uppercase">Surf Package</dt>
                <dd className="mt-1 font-medium text-[#17252B]">
                  {selectedPackage ? tLoc(selectedPackage.name, locale) : t("noPackage")}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#123F49] uppercase">Contact</dt>
                <dd className="mt-1 text-[#17252B]">
                  {fullName} ({email} · {phone})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#123F49] uppercase">Country</dt>
                <dd className="mt-1 text-[#17252B]">{country}</dd>
              </div>
            </dl>

            <div className="flex items-start gap-3 border border-[#123F49]/20 bg-[#123F49]/6 p-4 text-xs leading-relaxed text-[#17252B]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#123F49]" />
              <div className="space-y-1">
                <p className="font-semibold">{t("pricingNotePrelaunch")}</p>
                {availabilityNote && <p className="text-[#46575E]">{availabilityNote}</p>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 8: Confirmation */}
        {step === 8 && result && (
          <div className="space-y-6 py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center bg-[#123F49] text-[#E9B65C]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#A44F2C] uppercase">
              <TitritStar className="h-3.5 w-3.5" color="#C66B43" />
              <span>{t("referenceLabel")}: {result.referenceCode}</span>
            </div>
            <h2 className="font-editorial text-3xl text-[#17252B] sm:text-4xl">
              {t("successTitlePrelaunch")}
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#46575E] sm:text-base">
              {t("successBodyPrelaunch")}
            </p>
            {!result.backendConfigured && (
              <p className="mx-auto max-w-xl border border-[#C66B43]/40 bg-[#C66B43]/10 p-4 text-xs text-[#8F3D1B]">
                {t("backendUnconfiguredNotice")}
              </p>
            )}
          </div>
        )}

        {/* Wizard Controls */}
        {step < 8 && (
          <div className="mt-10 flex items-center justify-between border-t border-[#17252B]/12 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="inline-flex items-center gap-2 border border-[#17252B]/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#17252B] uppercase hover:border-[#123F49]"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                <span>{tCommon("previous")}</span>
              </button>
            ) : (
              <span />
            )}

            {step < 7 ? (
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center gap-2 bg-[#123F49] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#FAF8F3] uppercase hover:bg-[#17252B]"
              >
                <span>{tCommon("next")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 bg-[#C66B43] px-8 py-4 text-xs font-bold tracking-[0.16em] text-[#FAF8F3] uppercase hover:bg-[#123F49] disabled:opacity-60"
              >
                <Compass className="h-4 w-4" />
                <span>
                  {submitting
                    ? t("submitting")
                    : prelaunch
                      ? t("submitPrelaunch")
                      : t("submitLive")}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
