"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 bg-warm-sand">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Text Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-sm text-brass uppercase tracking-[0.3em] mb-4 font-body">
              Our Story
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-6">
              Heritage, Held in the Hand
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 font-body">
              Virasat began as a promise to the karigars of India — that the ancient art
              of brasswork would never be forgotten. We travel to the old craft towns,
              working directly with families who have shaped this metal for centuries.
            </p>
            <p className="text-muted-foreground leading-relaxed font-body">
              Every diya, idol and urli you bring home carries their hands, their history,
              and the quiet dignity of a craft passed down through generations.
            </p>
          </div>

          {/* Image */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl">
              <Image
                src="/images/about-artisan.png"
                alt="Indian artisan hand-engraving a brass vessel in a warmly lit workshop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-sage pt-12 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: "150+", label: "Artisan families" },
            { value: "40 yrs", label: "Avg. craft legacy" },
            { value: "100%", label: "Recycled brass" },
            { value: "12k+", label: "Homes graced" },
          ].map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-display text-4xl lg:text-5xl text-maroon mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground font-body uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
