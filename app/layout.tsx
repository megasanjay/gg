import "./global.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "./components/nav";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "./components/footer";
import Snow from "./components/snow";
import BackToTop from "./components/back-to-top";
import { baseUrl } from "./sitemap";

const title =
  "Giselle Garcia | Environmental Compliance & Stormwater Management";
const description =
  "Environmental compliance and stormwater management specialist in California. Experienced in CGP and Caltrans inspections, SWPPP development, water quality monitoring, and SMARTS regulatory reporting.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: title,
    template: "%s | Giselle Garcia",
  },
  description,
  keywords: [
    "Giselle Garcia",
    "Environmental Compliance Specialist",
    "Stormwater Management",
    "SWPPP",
    "Construction General Permit",
    "CGP Inspector",
    "Caltrans Standard Specifications Section 13",
    "SMARTS",
    "QSP",
    "Water Quality Monitoring",
    "Environmental Inspector California",
  ],
  authors: [{ name: "Giselle Garcia", url: baseUrl }],
  creator: "Giselle Garcia",
  publisher: "Giselle Garcia",
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title,
    description,
    url: baseUrl,
    siteName: "Giselle Garcia",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const cx = (...classes) => classes.filter(Boolean).join(" ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        "bg-white text-black dark:bg-black dark:text-white",
        GeistSans.variable,
        GeistMono.variable,
      )}
    >
      <head>
        <Script
          defer
          src="https://umami.sanjaysoundarajan.dev/mushroom"
          data-website-id="df2d84e4-57b6-49fa-a2e9-61a4c90ccce8"
          strategy="afterInteractive"
        />
      </head>
      <body className="mx-4 mt-8 max-w-3xl antialiased lg:mx-auto">
        <a
          href="#main-content"
          data-umami-event="skip-to-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-black"
        >
          Skip to content
        </a>
        <Snow />
        <div className="mt-6 flex min-w-0 flex-auto flex-col px-2 md:px-0">
          <Navbar />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex min-w-0 flex-auto flex-col focus:outline-none"
          >
            {children}
          </main>
          <Footer />
        </div>
        <BackToTop />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
