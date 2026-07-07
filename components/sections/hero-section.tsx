"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const maxScroll = 600;
      const progress = Math.min(scrollPosition / maxScroll, 1);
      const easeProgress =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      setScrollProgress(easeProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const borderRadius = scrollProgress * 24;
  const finalHeight = 600;
  const initialHeight = typeof window !== "undefined" ? window.innerHeight : 800;
  const currentHeight = initialHeight - (initialHeight - finalHeight) * scrollProgress;
  const horizontalPadding = scrollProgress * 48;

  return (
    <section className="relative bg-charcoal -mt-20 overflow-hidden">
      <div
        className="w-full bg-maroon"
        style={{
          paddingLeft: `${horizontalPadding}px`,
          paddingRight: `${horizontalPadding}px`,
          paddingTop: `${scrollProgress * 48}px`,
          paddingBottom: `${scrollProgress * 48}px`,
        }}
      >
        {/* Hero Image Container */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            height: `${currentHeight}px`,
            borderRadius: `${borderRadius}px`,
          }}
        >
          <Image
            src="/images/hero-brass.png"
            alt="Handcrafted Indian brass home decor collection glowing in warm candlelight"
            fill
            priority
            className={`object-cover transition-all duration-1000 ${
              isVisible ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />

          {/* Warm gradient overlay for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-charcoal/40" />

          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-16">
            {/* Mobile: Stacked Layout */}
            <div className="lg:hidden flex flex-col items-center text-center space-y-6 w-full">
              <p className="text-brass text-xs uppercase tracking-[0.35em]">
                Handcrafted in India
              </p>
              <h1
                className={`font-display text-5xl sm:text-6xl text-ivory italic transition-all duration-700 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                The Glow of Heritage
              </h1>

              <p
                className={`text-ivory/90 text-base transition-all duration-700 delay-400 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Timeless brass treasures, shaped by artisan hands and centuries of tradition.
              </p>

              <Link
                href="#shop"
                className={`flex items-center justify-center gap-2 bg-brass text-ivory px-6 py-4 rounded-full text-sm font-medium hover:bg-marigold transition-all duration-700 delay-500 w-full ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Explore the collection
                <span className="w-8 h-8 bg-ivory/20 rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </div>

            {/* Desktop Layout */}
            <div className="hidden lg:block">
              {/* Shop Now Button - Left */}
              <div
                className={`absolute left-16 bottom-16 transition-all duration-700 delay-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <Link
                  href="#shop"
                  className="inline-flex items-center gap-2 bg-brass text-ivory px-6 py-3 rounded-full text-sm font-medium hover:bg-marigold transition-colors"
                >
                  Explore the collection
                  <span className="w-8 h-8 bg-ivory/20 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>

              {/* Hero Text - Right */}
              <div className="absolute right-16 bottom-16 text-right">
                <p
                  className={`text-brass text-xs uppercase tracking-[0.35em] mb-4 transition-all duration-700 delay-200 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Handcrafted in India
                </p>
                <h1
                  className={`font-display text-7xl xl:text-8xl text-ivory italic transition-all duration-700 delay-300 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                >
                  {"The glow of heritage."}
                </h1>
                <p
                  className={`mt-4 text-ivory/90 text-sm max-w-md ml-auto transition-all duration-700 delay-400 text-left ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Timeless brass treasures, shaped by artisan hands and centuries of
                  tradition — brought home to light your everyday rituals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
