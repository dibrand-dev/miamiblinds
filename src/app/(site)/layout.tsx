import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ADS_ID, ADS_LABEL, GA_ID, SITE_NAME, SITE_URL } from "@/config/site";
import { robotsFor } from "@/lib/metadata";
import { JsonLd, businessLd, websiteLd } from "@/lib/jsonld";
import { loadHours } from "@/lib/content";
import "../globals.css";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { WhatsAppFloat } from "@/components/chrome/WhatsAppFloat";
import { MobileStickyBar } from "@/components/chrome/MobileStickyBar";
import { Analytics } from "@/components/chrome/Analytics";

// Fonts are self-hosted (no requests to Google Fonts): faster and more private.
const cormorant = localFont({
  src: [
    { path: "../../fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const allura = localFont({
  src: [{ path: "../../fonts/allura-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-allura",
  display: "swap",
});

const archivo = localFont({
  src: [
    { path: "../../fonts/archivo-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/archivo-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/archivo-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
});

const sourceSans = localFont({
  src: [
    { path: "../../fonts/source-sans-3-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/source-sans-3-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/source-sans-3-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  robots: robotsFor(true),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a72b9",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${allura.variable} ${archivo.variable} ${sourceSans.variable}`}>
      <body>
        <Analytics gaId={GA_ID} adsId={ADS_ID} adsLabel={ADS_LABEL} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={businessLd(await loadHours())} />
        <JsonLd data={websiteLd()} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
        <MobileStickyBar />
      </body>
    </html>
  );
}
