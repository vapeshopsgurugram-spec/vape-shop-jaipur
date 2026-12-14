import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
} from "lucide-react";
import type { BreadcrumbList, Graph, WebPage } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { catalogProducts } from "@/config/catalog";
import { jaipurLocationPages } from "@/config/locations-200";
import { getWhatsAppHref, siteConfig, siteUrl } from "@/config/seo";

interface LocationDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return jaipurLocationPages.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: LocationDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = jaipurLocationPages.find((item) => item.slug === slug);

  if (!loc) {
    return {
      title: "Location Not Found | Vape Shop Jaipur",
    };
  }

  return {
    title: `Vape Shop in ${loc.name}, Jaipur (${loc.pincode}) — ${loc.eta} Delivery | Vape Shop Jaipur`,
    description: `Order 100% authentic QR-verified disposable vapes, pod kits, and e-liquids in ${loc.name}, Jaipur (${loc.pincode}). Discreet same-day express delivery in ${loc.eta}.`,
    alternates: {
      canonical: `/locations/${loc.slug}`,
    },
    openGraph: {
      title: `Vape Shop in ${loc.name}, Jaipur — ${loc.eta} Express Delivery`,
      description: `Authentic QR-verified vapes and pod systems delivered to ${loc.name}, ${loc.zone}, Jaipur (${loc.pincode}).`,
      url: `/locations/${loc.slug}`,
    },
  };
}

export default async function LocationDetailPage({
  params,
}: LocationDetailProps) {
  const { slug } = await params;
  const loc = jaipurLocationPages.find((item) => item.slug === slug);

  if (!loc) {
    notFound();
  }

  const nearbyLocations = jaipurLocationPages
    .filter((item) => item.slug !== loc.slug && item.zone === loc.zone)
    .slice(0, 8);

  const featuredProducts = catalogProducts.slice(0, 4);
  const pageUrl = `${siteUrl}/locations/${loc.slug}`;

  const webpageSchema: WebPage = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `Vape Shop in ${loc.name}, Jaipur — ${loc.eta} Delivery`,
    description: `Same-day discreet delivery of authentic vapes and pod kits in ${loc.name}, Jaipur (${loc.pincode}).`,
    inLanguage: siteConfig.language,
  };

  const breadcrumbSchema: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Jaipur Locations",
        item: `${siteUrl}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: loc.name,
        item: pageUrl,
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [webpageSchema, breadcrumbSchema],
  };

  const safeJson = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJson }}
      />
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 transition hover:text-[#097883]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Home</span>
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/locations" className="transition hover:text-[#097883]">
                Jaipur Locations
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#097883]">{loc.name}</span>
            </nav>

            {/* Hero Header */}
            <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#097883]/25 bg-[#e6f4f5] px-3.5 py-1 text-xs font-bold text-[#097883]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{loc.zone}</span>
                  <span>•</span>
                  <span>Pin Code {loc.pincode}</span>
                  <span>•</span>
                  <span>{loc.eta}</span>
                </div>

                <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Vape Shop in{" "}
                  <span className="text-[#097883]">{loc.name}</span>, Jaipur —
                  Express Delivery
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Looking for 100% authentic, QR-verified disposable vapes,
                  pod systems, or heated tobacco kits in{" "}
                  <strong className="text-slate-900">{loc.name}</strong> (
                  {loc.zone}, Jaipur – {loc.pincode})? Vape Shop Jaipur
                  dispatches sealed factory stock in plain tamper-evident
                  packaging with an estimated doorstep arrival of{" "}
                  <strong className="text-[#097883]">{loc.eta}</strong>.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsAppHref(
                      `Hi Vape Shop Jaipur, I want express delivery in ${loc.name} (${loc.pincode}). Please share available stock.`
                    )}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi Vape Shop Jaipur, I want express delivery in ${loc.name} (${loc.pincode}). Please share available stock.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#097883] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#065860]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Order in {loc.name} on WhatsApp</span>
                  </a>
                  <Link
                    href="/#products"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#097883] hover:text-[#097883]"
                  >
                    <span>Browse All 72 Products</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Zone Info Box */}
              <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#097883]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Estimated Dispatch: {loc.eta}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <ShieldCheck
                    className="h-4 w-4 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span>Scannable QR Authenticity Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Package
                    className="h-4 w-4 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span>100% Plain Discreet Packaging</span>
                </div>
                <div className="border-t border-slate-200 pt-3 text-xs text-slate-600">
                  <strong className="text-slate-900">Corridor Landmarks:</strong>{" "}
                  {loc.landmarks}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Products for this Area */}
        <section className="border-b border-slate-200 bg-slate-50/50 py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Popular Devices Delivered to {loc.name}
              </h2>
              <Link
                href="/#products"
                className="text-xs font-bold text-[#097883] hover:underline sm:text-sm"
              >
                View Full Catalog &rarr;
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5 shadow-xs transition hover:border-[#097883] hover:shadow-md"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl border border-slate-100 bg-slate-50">
                    <Image
                      src={product.imageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-2.5 text-xs font-extrabold text-slate-900 group-hover:text-[#097883] sm:text-sm line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm font-extrabold text-[#097883] sm:text-base">
                    {product.price}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Local FAQs for this Location */}
        <section className="border-b border-slate-200 bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              Delivery &amp; Authenticity FAQs for {loc.name} ({loc.pincode})
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  How fast is delivery in {loc.name}?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Same-day express courier dispatch from our {loc.zone} hub
                  typically reaches {loc.name} ({loc.pincode}) within {loc.eta}.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Are devices QR-verified before dispatch?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Yes. Every disposable vape, pod kit, and e-liquid delivered in{" "}
                  {loc.name} is factory-sealed with a scannable manufacturer QR
                  hologram.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Is packaging discreet near {loc.landmarks.split(",")[0]}?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  All parcels across {loc.name} and {loc.landmarks} arrive in
                  plain, unbranded, tamper-evident outer packaging.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Jaipur Locations Cross-Links */}
        <section className="bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Nearby Delivery Locations in {loc.zone}
              </h2>
              <Link
                href="/locations"
                className="text-xs font-bold text-[#097883] hover:underline sm:text-sm"
              >
                All {jaipurLocationPages.length} Jaipur Locations &rarr;
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {nearbyLocations.map((near) => (
                <Link
                  key={near.slug}
                  href={`/locations/${near.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#097883] hover:bg-[#e6f4f5] hover:text-[#097883]"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span>{near.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
