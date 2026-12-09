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
import type { BreadcrumbList, Graph, Product } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { catalogProducts } from "@/config/catalog";
import { getWhatsAppHref, siteConfig, siteUrl } from "@/config/seo";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return catalogProducts.map((product) => ({
    slug: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = catalogProducts.find((p) => p.id === slug);

  if (!product) {
    return {
      title: "Product Not Found | Vape Shop Jaipur",
    };
  }

  return {
    title: `${product.name} — ${product.price} | Vape Shop Jaipur`,
    description: `${product.description} Price: ${product.price}. Same-day 30–60 minute discreet delivery across Jaipur.`,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.name} — ${product.price} | Vape Shop Jaipur`,
      description: product.description,
      url: `/products/${product.id}`,
      images: [
        {
          url: product.imageSrc,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = catalogProducts.find((p) => p.id === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = catalogProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const productUrl = `${siteUrl}/products/${product.id}`;

  const productSchema: Product = {
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.description,
    image: `${siteUrl}${product.imageSrc}`,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.numericPrice,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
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
        name: "Products",
        item: `${siteUrl}/#products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [productSchema, breadcrumbSchema],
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
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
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
            <Link href="/#products" className="transition hover:text-[#097883]">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#097883] line-clamp-1">{product.name}</span>
          </nav>

          {/* 2-Column Product Detail */}
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-xs">
                <Image
                  src={product.imageSrc}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#097883] px-3 py-1 text-xs font-bold text-white shadow-sm">
                  {product.tag}
                </span>
              </div>
            </div>

            {/* Right Info */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold tracking-wider text-slate-800">
                  {product.brand}
                </span>
                <span className="rounded-lg bg-[#e6f4f5] px-3 py-1 text-xs font-bold text-[#097883]">
                  {product.category}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#097883]">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-lg font-semibold text-slate-400 line-through">
                    {product.originalPrice}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>In Stock • Ready for Jaipur Dispatch</span>
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {product.description}
              </p>

              {/* Specifications Box */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-3 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-500">
                    Key Specifications
                  </span>
                  <span className="text-right font-bold text-slate-900">
                    {product.specs}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-3 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-500">
                    Flavor / Edition
                  </span>
                  <span className="text-right font-bold text-[#097883]">
                    {product.flavorHighlight}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-500">
                    Delivery Area
                  </span>
                  <span className="text-right font-bold text-slate-900">
                    {siteConfig.city} (30–60 Mins Express)
                  </span>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={getWhatsAppHref(
                    `Hi Vape Shop Jaipur, I want to order ${product.name} (${product.price}). Please confirm availability.`
                  )}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi Vape Shop Jaipur, I want to order ${product.name} (${product.price}). Please confirm availability.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#097883] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#065860]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order on WhatsApp — {product.price}</span>
                </a>
                <Link
                  href="/locations"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-[#097883] hover:text-[#097883]"
                >
                  <MapPin
                    className="h-4 w-4 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span>Check Delivery Zones</span>
                </Link>
              </div>

              {/* 3 Trust Guarantees */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    100% Authentic QR Sealed
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
                  <Clock
                    className="h-5 w-5 shrink-0 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    30–60 Min Jaipur Delivery
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
                  <Package
                    className="h-5 w-5 shrink-0 text-[#097883]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    Plain Discreet Packaging
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 border-t border-slate-200 pt-12">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  More in {product.category}
                </h2>
                <Link
                  href="/#products"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#097883] hover:underline"
                >
                  <span>View All</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {relatedProducts.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.id}`}
                    className="group rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5 shadow-xs transition hover:border-[#097883] hover:shadow-md"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl border border-slate-100 bg-slate-50">
                      <Image
                        src={item.imageSrc}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-2.5 text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-[#097883] line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-extrabold text-[#097883]">
                      {item.price}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
