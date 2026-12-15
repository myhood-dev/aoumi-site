import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "青海株式会社",
  description:
    "青海はAIとプロモーションで需要を創り、商流を変えるAIネイティブ商社です。",
  metadataBase: new URL("https://www.aoumi.art"),

  openGraph: {
    title: "青海株式会社",
    description:
      "青海はAIとプロモーションで需要を創り、商流を変えるAIネイティブ商社です。",
    siteName: "青海株式会社",
    type: "website",
    locale: "ja_JP",
    images: [{url:"/opengraph-image",width:1200,height:630,alt:"青海株式会社 商業を、再発明する。"}],

  },

  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: "青海株式会社",
    description:
      "青海はAIとプロモーションで需要を創り、商流を変えるAIネイティブ商社です。",

  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
