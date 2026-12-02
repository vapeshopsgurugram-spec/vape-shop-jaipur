"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/config/catalog";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      id="home"
      aria-label="Featured Promotions Banner"
      className="relative w-full overflow-hidden border-b border-slate-200 bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-5 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#097883]/20 bg-white shadow-sm">
          {/* Slides Track */}
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="w-full shrink-0"
                aria-hidden={idx !== activeIndex}
              >
                <a
                  href={slide.ctaHref}
                  tabIndex={idx === activeIndex ? 0 : -1}
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883]"
                >
                  {/* Mobile Portrait Banner (< md) */}
                  <div className="relative aspect-[1112/1415] w-full md:hidden">
                    <Image
                      src={slide.mobileImageSrc}
                      alt={slide.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Desktop Landscape Banner (>= md) */}
                  <div className="relative hidden aspect-[1983/793] w-full md:block">
                    <Image
                      src={slide.desktopImageSrc}
                      alt={slide.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1280px) 100vw, 1216px"
                      className="object-cover"
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous banner slide"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-800 shadow-md transition hover:border-[#097883] hover:text-[#097883] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883]"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next banner slide"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-800 shadow-md transition hover:border-[#097883] hover:text-[#097883] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883]"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === activeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-6 bg-[#097883]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
