import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { contactPhone, getWhatsAppHref, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Contact Vape Shop Jaipur | WhatsApp & Express Order Support",
  description:
    "Contact Vape Shop Jaipur for live stock checks, flavor availability, and same-day 30–60 minute express delivery across Jaipur.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-slate-500"
            >
              <Link href="/" className="transition hover:text-[#097883]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-900">Contact</span>
            </nav>

            {/* Page Title */}
            <div className="mt-5">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Contact <span className="text-[#097883]">Vape Shop Jaipur</span>
              </h1>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Fastest way to reach us is WhatsApp — instant replies during
                business hours.
              </p>
            </div>

            {/* 2 Side-by-Side Cards (Matching Reference Layout in White + #097883) */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Left Card: Call or WhatsApp */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Call or WhatsApp
                </h2>
                <p className="mt-2 text-base font-bold text-slate-800">
                  {contactPhone || "Jaipur Express WhatsApp Desk"}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsAppHref(
                      "Hi Vape Shop Jaipur, I would like to place an order or check live stock."
                    )}
                    className="inline-flex items-center gap-2 rounded-full bg-[#097883] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#065860]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  {contactPhone ? (
                    <a
                      href={`tel:${contactPhone}`}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[#097883] hover:text-[#097883]"
                    >
                      <Phone
                        className="h-4 w-4 text-[#097883]"
                        aria-hidden="true"
                      />
                      <span>Call now</span>
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[#097883] hover:text-[#097883]"
                    >
                      <span>Quick Inquiry Form</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Card: Service Coverage & Hours */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Service Coverage &amp; Hours
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {siteConfig.city}, {siteConfig.region}, {siteConfig.country} —
                  Same-Day Express Delivery
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Hours: Mon–Sun, 10:00 AM – 11:00 PM
                </p>

                <div className="mt-6">
                  <Link
                    href="/locations"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#097883] transition hover:text-[#065860]"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>View Jaipur Delivery Hubs</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Order Inquiry Form */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
