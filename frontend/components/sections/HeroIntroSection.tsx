"use client";

import { useState } from "react";
import { ArrowRight, MapPin, ShieldCheck, Truck } from "lucide-react";
import { jaipurNeighborhoods } from "@/config/catalog";

export function HeroIntroSection() {
  const [selectedArea, setSelectedArea] = useState<string>("Malviya Nagar");

  const activeNeighborhood =
    jaipurNeighborhoods.find((n) => n.name === selectedArea) ||
    jaipurNeighborhoods[0];

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Top Row: Headline + 3 Stat Cards */}
        <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#097883] sm:h-2 sm:w-2"
                aria-hidden="true"
              />
              <span>100% Genuine Vape Shop</span>
              <span className="text-slate-300">•</span>
              <span className="font-bold text-[#097883]">
                Jaipur Express Hub
              </span>
            </div>

            <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 leading-snug sm:mt-4 sm:text-3xl lg:text-[42px] lg:leading-[1.15]">
              Vape Shop Jaipur —{" "}
              <span className="text-[#097883]">#1 Authentic Store</span> &amp;
              30-Min Fast Delivery
            </h1>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              Looking for a verified{" "}
              <strong className="font-semibold text-slate-900">
                vape shop in Jaipur
              </strong>
              ? Get 100% genuine disposable vapes (Elf Bar, Lost Mary, iGET,
              Nasty Bolt), refillable pod kits (Caliburn, Vaporesso), coils, and
              premium imported nicotine salts delivered within 30–60 minutes
              across major Jaipur neighborhoods.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#097883] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#065860] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
              >
                <span>Explore Bestsellers</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
              <a
                href="#locations"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#097883] hover:text-[#097883] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
              >
                <Truck className="h-3.5 w-3.5 text-[#097883] sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Delivery Zones</span>
              </a>
            </div>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:w-[400px] shrink-0">
            <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-4 text-center shadow-xs">
              <div className="text-base font-extrabold text-[#097883] whitespace-nowrap sm:text-2xl">
                100%
              </div>
              <div className="mt-0.5 text-[10px] font-medium text-slate-600 sm:mt-1 sm:text-xs">
                Authentic QR
              </div>
            </div>
            <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-4 text-center shadow-xs">
              <div className="text-base font-extrabold text-slate-900 whitespace-nowrap sm:text-2xl">
                30–60m
              </div>
              <div className="mt-0.5 text-[10px] font-medium text-slate-600 sm:mt-1 sm:text-xs">
                Jaipur Delivery
              </div>
            </div>
            <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-4 text-center shadow-xs">
              <div className="text-base font-extrabold text-[#097883] whitespace-nowrap sm:text-2xl">
                14+
              </div>
              <div className="mt-0.5 text-[10px] font-medium text-slate-600 sm:mt-1 sm:text-xs">
                Jaipur Zones
              </div>
            </div>
          </div>
        </div>

        {/* Neighborhood Coverage Strip */}
        <div
          id="locations"
          className="mt-6 border-t border-slate-200 pt-5 sm:mt-10 sm:pt-8 scroll-mt-24"
        >
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#097883] sm:text-xs">
                <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>EXPRESS 30–60 MINUTES COVERAGE</span>
              </p>
              <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-2xl">
                Same-Day Delivery Across Jaipur Neighborhoods
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 sm:px-3.5 sm:py-2 sm:text-xs">
                {activeNeighborhood.name}:{" "}
                <strong className="text-[#097883]">
                  {activeNeighborhood.eta}
                </strong>{" "}
                ({activeNeighborhood.zone})
              </span>
              <a
                href="#contact"
                className="rounded-lg sm:rounded-xl bg-[#097883] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#065860] sm:px-4 sm:py-2 sm:text-xs"
              >
                Check My Area
              </a>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2.5">
            {jaipurNeighborhoods.map((area) => {
              const isActive = area.name === selectedArea;
              return (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => setSelectedArea(area.name)}
                  className={`inline-flex items-center gap-1 rounded-lg sm:rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs ${
                    isActive
                      ? "border-[#097883] bg-[#e6f4f5] text-[#097883]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#097883]/50 hover:text-[#097883]"
                  }`}
                >
                  <MapPin
                    className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                      isActive ? "text-[#097883]" : "text-rose-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{area.name}</span>
                  <span className="text-[10px] font-medium text-slate-500 sm:text-[11px]">
                    ({area.eta})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
