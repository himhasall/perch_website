import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perch Wine & Coffee Bar — Specialty Coffee & Wine in Delhi",
  description:
    "An easy-going wine bar with specialty coffee, European-inspired food, and a curated global wine list. 6 locations across Delhi & Mumbai — Khan Market, Vasant Vihar, GK2, Sunder Nursery, Saket, Bandra.",
  keywords: [
    "Perch Delhi",
    "wine bar Delhi",
    "coffee bar Delhi",
    "specialty coffee Delhi",
    "Khan Market restaurant",
    "Perch Wine Coffee Bar",
  ],
  openGraph: {
    title: "Perch Wine & Coffee Bar",
    description:
      "Wine, coffee, and simple delicious food. 6 locations across Delhi & Mumbai.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSerifDisplay.variable} ${dmSans.variable} ${cormorant.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
