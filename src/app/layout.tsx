import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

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
  title: "thrumble.college — NEP 2020 Compliant Higher-Education & Campus ERP",
  description:
    "Discover NEP 2020 multidisciplinary degree programs, academic departments, merit scholarships, campus placement drives, and research excellence — served live from thrumble.college ERP.",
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
