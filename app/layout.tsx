import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { UIProvider } from "../components/layout/UIContext";
import { AdsterraSitewide } from "../components/ads/AdsterraSitewide";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id"),
  title: {
    default: "LustHub: Free HD Porn Videos in 1080p Daily",
    template: "%s — LustHub",
  },
  description: "Watch free 1080p HD porn videos on LustHub. Curated US, European, MILF, Amateur, and global adult channels updated daily with zero registration.",
  openGraph: {
    title: "LustHub: Free HD Porn Videos in 1080p Daily",
    description: "Watch free 1080p HD porn videos on LustHub. Curated US, European, MILF, Amateur, and global adult channels updated daily with zero registration.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU", "de_DE", "fr_FR", "es_ES", "nl_NL"],
    siteName: "LustHub",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id",
    images: [
      {
        url: "/logo.webp",
        width: 512,
        height: 512,
        alt: "LustHub — Free HD Porn Videos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LustHub: Free HD Porn Videos in 1080p Daily",
    description: "Watch curated US, European, and global 1080p HD porn videos free on LustHub with no signup.",
    images: ["/logo.webp"],
  },
  verification: {
    google: "G71CC4n1uaSgqVnjIvv3JSKs78kXb2lYNn_yJXiEb7Q",
    yandex: "5b150ce1539896d4",
  },
  other: {
    rating: "RTA-5042-1996-1400-1577-RTA",
  },
  icons: {
    icon: "/favicon.webp",
    shortcut: "/favicon.webp",
    apple: "/favicon.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta httpEquiv="content-language" content="en" />
        <link rel="preconnect" href="https://www.eporner.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.eporner.com" />
      </head>
      <body className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} min-h-screen bg-[#0F0F0F] text-[#F1F1F1] antialiased font-sans`}>
        <UIProvider>
          {children}
        </UIProvider>

        {/* ── Adsterra Sitewide Ads ──────────────────────────────────────────
            Loads Popunder + Social Bar strictly once per session across all pages.
            strategy="afterInteractive" ensures LCP is never blocked.
        ─────────────────────────────────────────────────────────────────── */}
        <AdsterraSitewide />

        {/*
          ── Plausible Analytics ────────────────────────────────────────────
          Privacy-first, cookieless analytics.
          - strategy="afterInteractive" → loads after LCP, never blocks paint
          - SPA navigation is tracked automatically (Next.js pushState aware)
          - No cookies, no PII, no consent banner required
          - To activate: sign up at plausible.io and add lusthub.web.id
          ─────────────────────────────────────────────────────────────────── */}
        <Script
          src="https://plausible.io/js/script.js"
          data-domain="lusthub.web.id"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
