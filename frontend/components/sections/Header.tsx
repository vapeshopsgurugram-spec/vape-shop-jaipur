"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, MessageCircle, X, Zap } from "lucide-react";
import { getWhatsAppHref } from "@/config/seo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Brands", href: "/#brands" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-slate-200">
      {/* Top Announcement Bar */}
      <div className="bg-[#097883] text-white text-xs sm:text-sm py-2 px-4">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center font-medium">
          <span
            className="inline-block h-2 w-2 rounded-full bg-emerald-300 shrink-0"
            aria-hidden="true"
          />
          <Zap className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Same Day Express Delivery in Jaipur{" "}
            <span className="opacity-90">(Within 30–60 Mins)</span> • 100%
            Original Authentic
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883] rounded-lg"
        >
          <Image
            src="/logo.png"
            alt="Vape Shop Jaipur Logo"
            width={1024}
            height={426}
            priority
            className="h-10 w-auto sm:h-11 object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-[#097883] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883] rounded px-1 py-0.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#097883] hover:text-[#097883]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#097883]" aria-hidden="true" />
            <span>
              Delivering to <strong className="text-slate-900">Jaipur</strong>
            </span>
          </Link>

          <a
            href={getWhatsAppHref(
              "Hi Vape Shop Jaipur, I would like to check product availability and delivery time."
            )}
            data-whatsapp-link=""
            data-whatsapp-text="Hi Vape Shop Jaipur, I would like to check product availability and delivery time."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#097883] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#065860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:border-[#097883] hover:text-[#097883] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-[#e6f4f5] hover:text-[#097883]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <Link
              href="/locations"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700"
            >
              <MapPin className="h-3.5 w-3.5 text-[#097883]" aria-hidden="true" />
              <span>Delivering to Jaipur (30–60 Mins)</span>
            </Link>
            <a
              href={getWhatsAppHref(
                "Hi Vape Shop Jaipur, I would like to check product availability."
              )}
              data-whatsapp-link=""
              data-whatsapp-text="Hi Vape Shop Jaipur, I would like to check product availability."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#097883] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
