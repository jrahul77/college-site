import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const fontSerif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const fontSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — US Research University & Higher-Education Campus ERP`,
  description:
    `Discover NECHE & ABET accredited undergraduate and graduate degree programs, academic schools, merit scholarships, campus recruiting, and research excellence — served live from ${BRAND_LOGO_TEXT} ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body className="font-sans bg-[#F8F5EE] text-[#1F1C18] antialiased selection:bg-[#6B1420] selection:text-[#F8F5EE]">
        {children}
      </body>
    </html>
  );
}
