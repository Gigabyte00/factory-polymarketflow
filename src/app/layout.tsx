import { marketEventsPaused } from "@/lib/market-data-mode";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { getTickerData } from "@/components/layout/live-ticker";
import { Sidebar } from "@/components/layout/sidebar";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BackToTop } from "@/components/ui/back-to-top";
import { OrganizationSchema, WebSiteSchema, SoftwareAppSchema } from "@/components/structured-data";
import { isPerpsLive } from "@/lib/flags";
import { unstable_cache } from "next/cache";

const getCachedTickerData = unstable_cache(
  async () => getTickerData(),
  ["ticker-data"],
  { revalidate: 300 } // 5 minutes
);

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const metadata: Metadata = {
    other: { verification: 'e0ebe1cf3bb85fbc32b02b10dee27b92' },
  metadataBase: new URL("https://polymarketflow.com"),
  title: {
    default: "PolymarketFlow - Prediction Market Intelligence",
    template: "%s | PolymarketFlow",
  },
  description:
    "Real-time analytics, whale tracking, and smart alerts for Polymarket traders. Track markets, follow smart money, and get notified when opportunities arise.",
  keywords: [
    "polymarket",
    "prediction market",
    "analytics",
    "whale tracker",
    "price alerts",
    "trading intelligence",
    "prediction market data",
    "polymarket whales",
    "polymarket alerts",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    title: "PolymarketFlow - Prediction Market Intelligence",
    description:
      "Real-time analytics, whale tracking, and smart alerts for Polymarket traders.",
    url: "https://polymarketflow.com",
    siteName: "PolymarketFlow",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PolymarketFlow - Prediction Market Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PolymarketFlow - Prediction Market Intelligence",
    description:
      "Real-time analytics, whale tracking, and smart alerts for Polymarket traders.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    // Bing Webmaster ownership via the meta-tag method, not the DNS CNAME: Namecheap's setHosts
    // is a full replace of the apex zone. Per-USER AuthenticationCode, identical fleet-wide.
    other: { 'msvalidate.01': 'ADC044B777B9441467FAA1E2BA7BDCAE' },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [tickerData, perpsLive] = await Promise.all([
    marketEventsPaused ? Promise.resolve([]) : getCachedTickerData(),
    isPerpsLive(),
  ]);

  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Analytics 4 */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });/* affiliate_click listener v1 (Block 13) */document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var a=t.closest('a[href*="/go/"]');if(!a||!window.gtag)return;var h=a.getAttribute('href')||'';var i=h.indexOf('/go/');if(i<0)return;var rest=h.slice(i+4);var s=rest.split('?')[0].split('#')[0];if(!s)return;var b=(a.dataset&&a.dataset.brand)||s.split('-').slice(0,2).join(' ');var p=(a.dataset&&a.dataset.placement)||'unknown';window.gtag('event','affiliate_click',{event_category:'conversion',affiliate_brand:b,brand:b,placement:p,slug:s});},true);
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <OrganizationSchema />
        <WebSiteSchema />
        {!marketEventsPaused && <SoftwareAppSchema />}
        <Navbar tickerData={tickerData} showPerps={perpsLive} />
        <div className="flex flex-1" role="presentation">
          <Sidebar />
          <main className="flex-1 overflow-auto" role="main">{children}</main>
        </div>
        <Footer showPerps={perpsLive} />

        <BackToTop />

        {/* Vercel Analytics */}
        <Analytics />

        {/* Vercel Speed Insights */}
        <SpeedInsights />
      </body>
    </html>
  );
}
