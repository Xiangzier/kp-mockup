import type { Metadata } from "next";
import { Noto_Serif_TC, Noto_Serif_SC, Noto_Sans_TC, Noto_Serif_Tibetan, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif-tc",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif-sc",
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans-tc",
  display: "swap",
});

const notoSerifTibetan = Noto_Serif_Tibetan({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif-tibetan",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "圓滿法藏·佛典漢譯 — 網站設計方案",
  description: "Kumarajiva Project website design mockups",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSerifTC.variable} ${notoSerifSC.variable} ${notoSansTC.variable} ${notoSerifTibetan.variable} ${sourceSans3.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
