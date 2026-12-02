import type { Metadata } from "next";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const isProductionSiteUrlConfigured =
  /^https:\/\/(?!example\.com\b|localhost\b|127\.0\.0\.1\b)/i.test(
    normalizedSiteUrl
  );

/**
 * Resolved base URL for metadataBase and local development.
 * Production builds should set NEXT_PUBLIC_SITE_URL to the verified HTTPS domain.
 */
export const siteUrl = normalizedSiteUrl || "http://localhost:3000";

export const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";
export const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";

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
  title:
    "Vape Shop Jaipur — Authentic Vapes, Pod Kits & Express Delivery in Jaipur",
  description:
    "Vape Shop Jaipur offers 100% authentic disposable vapes, refillable pod systems, starter kits, coils, and e-liquids with discreet same-day express delivery across Jaipur.",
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
