import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BlogListing } from "@/components/sections/BlogListing";

export const metadata: Metadata = {
  title: "Vape Blog — Buying Guides & Jaipur Delivery Advice | Vape Shop Jaipur",
  description:
    "Buying guides, authentic device comparisons, pod system reviews, and Jaipur express delivery advice from Vape Shop Jaipur.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="transition hover:text-[#097883]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900">Blog</span>
          </nav>

          {/* Header */}
          <div className="mt-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Vape <span className="text-[#097883]">Blog</span>
            </h1>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Buying guides, brand comparisons and Jaipur delivery advice.
            </p>
          </div>

          <BlogListing />
        </section>
      </main>
      <Footer />
    </>
  );
}
