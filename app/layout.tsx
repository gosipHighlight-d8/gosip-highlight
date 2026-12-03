
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://gosip-highlight.vercel.app";
const GA_MEASUREMENT_ID = "G-RWMQD19N59";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Gosip Highlight | Latest NBA & WNBA Basketball News",
    template: "%s | Gosip Highlight",
  },

  description:
    "Stay updated with the latest NBA and WNBA news, basketball highlights, player stories, game analysis, breaking stories and trending basketball moments.",

  keywords: [
    "NBA news",
    "WNBA news",
    "NBA basketball",
    "WNBA basketball",
    "basketball news",
    "NBA highlights",
    "WNBA highlights",
    "NBA player stories",
    "WNBA player stories",
    "basketball analysis",
  ],

  applicationName: "Gosip Highlight Media",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  verification: {
    google: "g3sWrL7hyKfRMa8m0mv-HJTVTXsKw0HrlW3-6pvmOjM",
  },

  openGraph: {
    title: "Gosip Highlight | NBA & WNBA Basketball News",
    description:
      "Your daily dose of NBA and WNBA basketball news, highlights, player stories and analysis.",
    url: siteUrl,
    siteName: "Gosip Highlight Media",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Gosip Highlight | NBA & WNBA News",
    description:
      "Your daily dose of NBA and WNBA basketball news, highlights and stories.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
