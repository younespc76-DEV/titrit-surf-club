import type { Locale } from "@/types/domain";

export interface EmailPayload {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export function buildInterestConfirmationEmail(params: {
  fullName: string;
  email: string;
  referenceCode: string;
  checkIn: string;
  checkOut: string;
  accommodationName: string;
  locale: Locale;
}): EmailPayload {
  const isFr = params.locale === "fr";
  const isAr = params.locale === "ar";

  const subject = isFr
    ? `TITRIT SURF CLUB — Intérêt enregistré (${params.referenceCode})`
    : isAr
      ? `TITRIT SURF CLUB — تم تسجيل اهتمامك (${params.referenceCode})`
      : `TITRIT SURF CLUB — Reservation Interest Received (${params.referenceCode})`;

  const greeting = isFr
    ? `Bonjour ${params.fullName},`
    : isAr
      ? `مرحباً ${params.fullName}،`
      : `Hello ${params.fullName},`;

  const bodyLine = isFr
    ? `Merci pour votre intérêt pour TITRIT SURF CLUB à Taghazout. Ceci est une inscription pré-lancement sans engagement et sans paiement.`
    : isAr
      ? `شكراً لتسجيل اهتمامك في TITRIT SURF CLUB في تاغازوت. هذا التسجيل مخصّص لمرحلة ما قبل الافتتاح وهو غير مُلزم ولا يتضمن أي دفع.`
      : `Thank you for registering your early interest with TITRIT SURF CLUB in Taghazout, Morocco. Because we are currently in pre-launch, this is a non-binding inquiry with no payment charged.`;

  const dir = isAr ? "rtl" : "ltr";

  const text = `${greeting}\n\n${bodyLine}\n\nReference: ${params.referenceCode}\nDates: ${params.checkIn} -> ${params.checkOut}\nConcept: ${params.accommodationName}\n\nFollow your star. Ride your wave.\nTITRIT SURF CLUB (ⵜⵉⵜⵔⵉⵜ) · Taghazout, Morocco`;

  const html = `
    <div dir="${dir}" style="font-family: Georgia, serif; background:#F5EFE4; color:#17252B; padding:32px; max-width:600px; margin:0 auto;">
      <div style="border-bottom:1px solid #C66B43; padding-bottom:16px; margin-bottom:24px;">
        <p style="margin:0; font-size:12px; letter-spacing:3px; color:#123F49; font-family:Arial,sans-serif; text-transform:uppercase;">TITRIT SURF CLUB · ⵜⵉⵜⵔⵉⵜ</p>
        <h1 style="margin:8px 0 0; font-size:26px; font-weight:500;">Follow your star. Ride your wave.</h1>
      </div>
      <p style="font-family:Arial,sans-serif; font-size:15px; line-height:1.6;">${greeting}</p>
      <p style="font-family:Arial,sans-serif; font-size:15px; line-height:1.6;">${bodyLine}</p>
      <div style="background:#FAF8F3; border:1px solid #E5D9C3; padding:18px; margin:24px 0; font-family:Arial,sans-serif; font-size:14px;">
        <p style="margin:4px 0;"><strong>Reference:</strong> ${params.referenceCode}</p>
        <p style="margin:4px 0;"><strong>Preferred Dates:</strong> ${params.checkIn} &rarr; ${params.checkOut}</p>
        <p style="margin:4px 0;"><strong>Concept Category:</strong> ${params.accommodationName}</p>
      </div>
      <p style="font-family:Arial,sans-serif; font-size:12px; color:#46575E;">Taghazout, Morocco · Pre-Launch Community</p>
    </div>
  `.trim();

  return { to: params.email, subject, text, html };
}
