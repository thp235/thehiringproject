import type { Metadata, Viewport } from "next";
import { Inter_Tight, EB_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SmoothScrollProvider } from "@/lib/smooth-scroll-provider";
import { EnquiryProvider } from "@/lib/enquiry-context";
import { MetaPixel } from "@/components/meta-pixel";
import { CookieConsent } from "@/components/cookie-consent";
import { GoogleTagManager } from "@next/third-parties/google";

const GTM_ID = "GTM-TVM8XPDH";

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-serif-italic",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  display: "swap",
});

const siteUrl = "https://www.thehiringproject.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Hiring Project — Career coaching for ambitious professionals",
    template: "%s | The Hiring Project",
  },
  description:
    "Resume writing, LinkedIn optimisation, career strategy and interview coaching for professionals building a career abroad.",
  openGraph: {
    title: "The Hiring Project — Career coaching for ambitious professionals",
    description:
      "Resume writing, LinkedIn optimisation, career strategy and interview coaching through The Job Ready Program.",
    url: siteUrl,
    siteName: "The Hiring Project",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Hiring Project — Career coaching for ambitious professionals",
    description:
      "Resume writing, LinkedIn optimisation, career strategy and interview coaching for professionals building a career abroad.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${interTight.variable} ${ebGaramond.variable}`}>
      <GoogleTagManager gtmId={GTM_ID} />
      <body>
        {/* Google Consent Mode v2 — must run before GTM fires any tags */}
        <Script
          id="consent-mode-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'analytics_storage': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        {/* GTM-TC856SKV — loaded exactly as Google provided */}
        <Script
          id="gtag-tc856skv"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TC856SKV"
        />
        <Script
          id="gtag-tc856skv-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
          }}
        />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <MetaPixel />
        <SmoothScrollProvider>
          <EnquiryProvider>{children}</EnquiryProvider>
        </SmoothScrollProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
