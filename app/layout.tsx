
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
  title: {
    default: "Gosip Highlight Media | NBA & WNBA News",
    template: "%s | Gosip Highlight Media",
  },
  description:
    "Your daily dose of NBA and WNBA basketball. Get the latest basketball news, player stories, game highlights, analysis, and trending stories.",
  keywords: [
    "NBA news",
    "WNBA news",
    "basketball news",
    "NBA highlights",
    "WNBA highlights",
    "basketball stories",
    "NBA player stories",
    "WNBA player stories",
  ],
  verification: {
    google: "g3sWrL7hyKfRMa8m0mv-HJTVTXsKw0HrlW3-6pvmOjM",
  },
  openGraph: {
    title: "Gosip Highlight Media",
    description:
      "Your daily dose of NBA and WNBA basketball.",
    siteName: "Gosip Highlight Media",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
