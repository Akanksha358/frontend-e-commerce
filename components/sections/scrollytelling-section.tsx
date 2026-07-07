"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Hammer, Ruler, Truck } from "lucide-react";

export function ProductDetailSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-warm-sand">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Product Image */}
          <div
            className={`transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="aspect-square relative overflow-hidden bg-ivory rounded-2xl">
              <Image
                src="/images/product-peacock-diya.jpg"
                alt="Mayura peacock brass oil lamp surrounded by marigold flowers"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div
            className={`flex flex-col justify-center transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4 font-body">
              Signature Piece
            </p>
            <h2 className="font-display text-4xl lg:text-5xl text-charcoal mb-2">
              Mayura Peacock Diya
            </h2>
            <p className="text-xl text-maroon mb-6 font-body">₹8,400</p>

            <p className="text-muted-foreground leading-relaxed mb-8 font-body">
              A hand-cast brass oil lamp crowned with a graceful peacock — the symbol
              of beauty and grace in Indian lore. Its multi-wick basin casts a warm,
              sacred glow, turning every aarti and celebration into a moment to remember.
            </p>

            {/* Info Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="px-1">
                <Hammer className="w-8 h-8 mb-3 text-brass" strokeWidth={1.25} />
                <h3 className="text-sm font-medium text-charcoal mb-2 font-body">
                  Handcrafted
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-body">
                  Sand-cast and hand-engraved by artisans of Moradabad.
                </p>
              </div>
              <div className="px-1">
                <Ruler className="w-8 h-8 mb-3 text-brass" strokeWidth={1.25} />
                <h3 className="text-sm font-medium text-charcoal mb-2 font-body">
                  Dimensions
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-body">
                  Height 30cm · Solid brass · 1.6kg heirloom weight.
                </p>
              </div>
              <div className="px-1">
                <Truck className="w-8 h-8 mb-3 text-brass" strokeWidth={1.25} />
                <h3 className="text-sm font-medium text-charcoal mb-2 font-body">
                  Shipping
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-body">
                  Free across India. Safe packaging. 7-day returns.
                </p>
              </div>
            </div>

            {/* Buy Button */}
            <button
              type="button"
              className="w-full bg-maroon text-ivory py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-charcoal transition-colors"
            >
              Add to cart
            </button>
          </div>
        </div>

        {/* Browse More Section */}
        <div
          className={`mt-24 transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="font-display text-2xl lg:text-3xl text-charcoal mb-8">
            You may also cherish
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: "Kamal Urli Bowl", price: 6200, image: "/images/product-urli.png" },
              { name: "Mandir Ghanti Bell", price: 2900, image: "/images/product-bell.png" },
              { name: "Deepak Candle Stand", price: 4600, image: "/images/product-candlestand.png" },
            ].map((product, index) => (
              <Link
                key={product.name}
                href="#"
                className="group text-center"
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-ivory mb-4 rounded-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-display text-lg text-charcoal mb-1">
                  {product.name}
                </h4>
                <p className="text-muted-foreground text-sm font-body">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
