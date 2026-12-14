import type { Metadata } from "next";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.vapeshopsjaipur.in";
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const isProductionSiteUrlConfigured =
  /^https:\/\/(?!example\.com\b|localhost\b|127\.0\.0\.1\b)/i.test(
    normalizedSiteUrl
  );

/**
 * Resolved base URL for metadataBase, canonicals, robots.txt, sitemap.xml, and JSON-LD.
 */
export const siteUrl = normalizedSiteUrl;

export const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "917425895235";

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";
export const contactPhone =
  process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+91 74258 95235";

export function getWhatsAppHref(message: string): string {
  const encoded = encodeURIComponent(message);
  if (whatsappNumber) {
    return `https://wa.me/${whatsappNumber}?text=${encoded}`;
  }
  return `#contact`;
}

export const siteConfig = {
  brandName: "Vape Shop Jaipur",
  shortName: "Vape Shop Jaipur",
  tagline: "100% Authentic Devices & Same-Day Jaipur Express Delivery",
  city: "Jaipur",
  region: "Rajasthan",
  country: "India",
  locale: "en_IN",
  language: "en",
  primaryColor: "#097883",
  backgroundColor: "#ffffff",
  title: "Vape Shop Jaipur | Authentic Vapes & Same-Day Delivery",
  description:
    "Vape Shop Jaipur (Vape Store Jaipur) offers 100% authentic QR-verified disposable vapes, pod kits, coils & e-liquids with 30–60 min discreet Jaipur delivery.",
  ogImagePath: "/opengraph-image",
  serviceAreas: [
    "Malviya Nagar",
    "Vaishali Nagar",
    "C-Scheme",
    "Mansarovar",
    "Raja Park",
    "MI Road",
    "Tonk Road",
    "Bani Park",
    "Jagatpura",
    "Sodala",
    "Civil Lines",
    "Gopalpura",
    "Jhotwara",
    "Sitapura",
  ],
} as const;

export const homeMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.brandName,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.ogImagePath,
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};
