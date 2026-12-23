import Link from "next/link";
import { fontVariables } from "@/app/layout";

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-screen items-center justify-center bg-[#17252B] px-6 text-center text-[#FAF8F3]">
        <div className="max-w-md space-y-6">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#E9B65C] uppercase">
            404 · OUAZZI SURF CLUB
          </p>
          <h1 className="font-editorial text-4xl font-medium">Lost beyond the reef.</h1>
          <p className="text-sm leading-relaxed text-[#F5EFE4]/75">
            The route you requested could not be found. Return to Taghazout&apos;s shore.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#E9B65C] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#17252B] uppercase"
          >
            Return to Homepage
          </Link>
        </div>
      </body>
    </html>
  );
}
