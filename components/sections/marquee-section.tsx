"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const newArrivals = [
  {
    id: 1,
    name: "Mayura Peacock Diya",
    price: 8400,
    image: "/images/product-peacock-diya.jpg",
  },
  {
    id: 2,
    name: "Kamal Urli Bowl",
    price: 6200,
    image: "/images/product-urli.png",
  },
  {
    id: 3,
    name: "Vighnaharta Ganesha",
    price: 5600,
    image: "/images/product-ganesha.png",
  },
];

export function NewArrivalsSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-3 font-body">
              Naya Sangraha
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-charcoal">
              New Arrivals
            </h2>
          </div>

          <Link
            href="#shop"
            className={`text-sm text-muted-foreground hover:text-maroon transition-all duration-700 font-body underline underline-offset-4 decoration-brass ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            View all pieces
          </Link>
        </div>

        {/* Products Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newArrivals.map((product, index) => (
            <Link
              key={product.id}
              href="#"
              className={`group transition-all duration-700 text-center ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="aspect-[4/5] relative overflow-hidden bg-warm-sand mb-4 rounded-lg">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-display text-lg text-charcoal mb-1">
                {product.name}
              </h3>
              <p className="text-muted-foreground text-sm font-body">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
