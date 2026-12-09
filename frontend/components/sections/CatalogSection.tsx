"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import { catalogProducts, type ProductCategory } from "@/config/catalog";
import { getWhatsAppHref } from "@/config/seo";

const categories: ProductCategory[] = [
  "All",
  "Disposable Vapes",
  "Pod Systems",
  "Starter Kits",
  "Heated Tobacco Kits",
  "Premium E-Liquids",
  "Coils & Pods",
];

export function CatalogSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      All: catalogProducts.length,
      "Disposable Vapes": 0,
      "Pod Systems": 0,
      "Starter Kits": 0,
      "Heated Tobacco Kits": 0,
      "Premium E-Liquids": 0,
      "Coils & Pods": 0,
    };
    for (const p of catalogProducts) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogProducts.filter((product) => {
      const matchesCat =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.specs.toLowerCase().includes(q) ||
        product.flavorHighlight.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="products"
      className="bg-white py-14 sm:py-16 border-b border-slate-200 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#097883]">
              <span
                className="h-2 w-2 rounded-full bg-[#097883]"
                aria-hidden="true"
              />
              <span>VERIFIED 100% AUTHENTIC CATALOG</span>
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Trending Devices &amp; Flavors
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Showing {filteredProducts.length} verified products with same-day
              Jaipur dispatch (30–60 Mins Delivery)
            </p>
          </div>

          <div className="w-full md:w-80">
            <label htmlFor="catalog-search" className="sr-only">
              Search brand, device, or puffs
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand, device, flavor..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#097883] focus:outline-none focus:ring-2 focus:ring-[#097883]/20"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Product Categories"
          className="mt-6 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-[#097883] bg-[#097883] text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#097883] hover:text-[#097883]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-base font-semibold text-slate-800">
              No matching devices found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-xl bg-[#097883] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065860]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5 shadow-xs transition hover:border-[#097883] hover:shadow-md"
              >
                <div>
                  {/* Card Top Badges */}
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center rounded-full bg-[#097883] px-2 py-0.5 text-[10px] font-bold text-white truncate">
                      {product.tag}
                    </span>
                    <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold tracking-wider text-slate-700 shrink-0">
                      {product.brand}
                    </span>
                  </div>

                  {/* Product Image -> Links to Detail Page */}
                  <Link
                    href={`/products/${product.id}`}
                    className="mt-2 relative block aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl border border-slate-100 bg-slate-50"
                  >
                    <Image
                      src={product.imageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </Link>

                  {/* Product Name & Price */}
                  <div className="mt-2.5">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-xs font-extrabold leading-snug text-slate-900 transition group-hover:text-[#097883] sm:text-sm line-clamp-2"
                    >
                      {product.name}
                    </Link>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between gap-1.5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-extrabold text-[#097883] sm:text-base">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] sm:text-xs font-medium text-slate-400 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="hidden sm:inline-flex text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      In Stock
                    </span>
                  </div>

                  <p className="mt-1 hidden sm:block text-[11px] font-medium text-slate-500 line-clamp-1">
                    {product.specs}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-slate-100 pt-2.5">
                  <Link
                    href={`/products/${product.id}`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#097883]/30 bg-white px-2 py-1.5 text-[11px] sm:text-xs font-semibold text-[#097883] transition hover:bg-[#e6f4f5]"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppHref(
                      `Hi Vape Shop Jaipur, I want to order ${product.name} (${product.price}).`
                    )}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi Vape Shop Jaipur, I want to order ${product.name} (${product.price}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#097883] px-2 py-1.5 text-[11px] sm:text-xs font-semibold text-white transition hover:bg-[#065860]"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden="true" />
                    <span>Order</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
