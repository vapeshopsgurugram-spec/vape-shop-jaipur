import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronLeft, Clock, MapPin, Sparkles } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { jaipurLocationHubs } from "@/config/pages-data";
import { jaipurLocationPages } from "@/config/locations-200";
import { siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: `Jaipur Locations & ${jaipurLocationPages.length} Express Delivery Areas | Vape Shop Jaipur`,
  description: `Explore Vape Shop Jaipur express delivery hubs and ${jaipurLocationPages.length}+ Jaipur neighborhoods including Malviya Nagar, C-Scheme, Vaishali Nagar, Mansarovar, Raja Park, Jagatpura, and Tonk Road.`,
  alternates: {
    canonical: "/locations",
  },
};

export default function LocationsPage() {
  const zones = Array.from(new Set(jaipurLocationPages.map((l) => l.zone)));

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-slate-500"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 transition hover:text-[#097883]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">&rsaquo;</span>
            <span className="text-[#097883]">Jaipur Locations</span>
          </nav>

          {/* Header */}
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#097883]/25 bg-[#e6f4f5] px-3.5 py-1.5 text-xs font-semibold text-[#097883]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Local Express Hub Network • {jaipurLocationPages.length}{" "}
                {siteConfig.city} Delivery Areas
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Vape Shop Jaipur —{" "}
              <span className="text-[#097883]">
                Store Locations &amp; Express Hubs
              </span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              We operate dedicated local dispatch routes across Jaipur to
              deliver authentic, QR-verified devices within 25 to 60 minutes.
              Select your neighborhood below to check pin code coverage,
              estimated delivery times, and key landmarks.
            </p>
          </div>

          {/* 3-Column Major Hubs Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jaipurLocationHubs.map((hub) => (
              <article
                key={hub.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#097883] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {hub.name}
                    </h2>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#097883]/30 bg-[#e6f4f5] px-2.5 py-1 text-[11px] font-bold text-[#097883]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>{hub.eta}</span>
                    </span>
                  </div>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#097883]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{hub.hubLabel}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {hub.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    PINCODES COVERED:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {hub.pincodes.map((pin) => (
                      <span
                        key={pin}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800"
                      >
                        {pin}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    KEY AREAS:
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {hub.keyAreas}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Complete 211+ Jaipur Locations Directory (Crawlable 1-Hop Links) */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#097883]">
                COMPLETE JAIPUR COVERAGE DIRECTORY
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                All {jaipurLocationPages.length} Jaipur Delivery Locations
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Click any Jaipur locality, sector, or market below for dedicated
                delivery timing, pin code coverage, and local stock availability.
              </p>
            </div>

            <div className="mt-8 space-y-8">
              {zones.map((zone) => {
                const zoneLocations = jaipurLocationPages.filter(
                  (item) => item.zone === zone
                );
                return (
                  <div
                    key={zone}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                        {zone}
                      </h3>
                      <span className="rounded-full bg-[#e6f4f5] px-3 py-1 text-xs font-bold text-[#097883]">
                        {zoneLocations.length} Areas
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                      {zoneLocations.map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/locations/${loc.slug}`}
                          className="group flex items-center justify-between gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#097883] hover:text-[#097883]"
                        >
                          <span className="truncate">{loc.name}</span>
                          <ArrowRight
                            className="h-3 w-3 shrink-0 text-slate-400 transition group-hover:text-[#097883]"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
