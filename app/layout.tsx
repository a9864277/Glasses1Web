import type { Metadata } from "next";
import { Noto_Serif_TC, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-noto-serif-tc",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "真善美眼鏡 Since 1990 | 桃園八德專業驗光",
  description:
    "真善美眼鏡自 1990 年創立，深耕桃園八德逾 35 年。由國家合格驗光師秦悅誠親自把關，提供專業驗光、全視線變色鏡片、精品光學鏡框與太陽眼鏡。",
  keywords: [
    "真善美眼鏡",
    "八德眼鏡行",
    "桃園驗光",
    "Transitions 全視線",
    "變色鏡片",
    "配眼鏡",
  ],
  openGraph: {
    title: "真善美眼鏡 Since 1990",
    description: "35 年專業驗光 · 用心為您挑選每一副眼鏡",
    type: "website",
    locale: "zh_TW",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant-TW" className={`${notoSerifTC.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
