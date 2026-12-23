import { Playfair_Display, Manrope, Noto_Sans_Arabic, Noto_Sans_Tifinagh } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

const notoTifinagh = Noto_Sans_Tifinagh({
  subsets: ["tifinagh"],
  weight: ["400"],
  variable: "--font-noto-tifinagh",
  display: "swap",
});

export const fontVariables = `${playfair.variable} ${manrope.variable} ${notoArabic.variable} ${notoTifinagh.variable}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
