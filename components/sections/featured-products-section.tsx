"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const categories = ["All", "Diyas & Lamps", "Idols", "Urlis & Bowls", "Puja", "Figurines"];

const products = [
  {
    id: 1,
    name: "Mayura Peacock Diya",
    price: 8400,
    image: "/images/product-peacock-diya.jpg",
    category: "Diyas & Lamps",
  },
  {
    id: 2,
    name: "Kamal Urli Bowl",
    price: 6200,
    image: "/images/product-urli.png",
    category: "Urlis & Bowls",
  },
  {
    id: 3,
    name: "Vighnaharta Ganesha",
    price: 5600,
    image: "/images/product-ganesha.png",
    category: "Idols",
  },
  {
    id: 4,
    name: "Mangal Kalash",
    price: 4300,
    image: "/images/product-kalash.png",
    category: "Puja",
  },
  {
    id: 5,
    name: "Gaja Elephant Pair",
    price: 7100,
    image: "/images/product-elephant.png",
    category: "Figurines",
  },
  {
    id: 6,
    name: "Pancharti Puja Thali",
    price: 3800,
    image: "/images/product-thali.png",
    category: "Puja",
  },
  {
    id: 7,
    name: "Mandir Ghanti Bell",
    price: 2900,
    image: "/images/product-bell.png",
    category: "Puja",
  },
  {
    id: 8,
    name: "Nataraja Cosmic Dancer",
    price: 12400,
    image: "/images/product-nataraja.png",
    category: "Idols",
  },
  {
    id: 9,
    name: "Pushpa Engraved Vase",
    price: 5200,
    image: "/images/product-vase.png",
    category: "Figurines",
  },
  {
    id: 10,
    name: "Deepak Candle Stand",
    price: 4600,
    image: "/images/product-candlestand.png",
    category: "Diyas & Lamps",
  },
  // {
  //   id: 11,
  //   name: "Kuber Urli Centerpiece",
  //   price: 6900,
  //   image: "/images/product-urli.png",
  //   category: "Urlis & Bowls",
  // },
  // {
  //   id: 12,
  //   name: "Riddhi Siddhi Ganesha",
  //   price: 6100,
  //   image: "/images/product-ganesha.png",
  //   category: "Idols",
  // },
  // {
  //   id: 13,
  //   name: "Aarti Peacock Lamp",
  //   price: 9200,
  //   image: "/images/product-peacock-diya.jpg",
  //   category: "Diyas & Lamps",
  // },
  // {
  //   id: 14,
  //   name: "Shubh Labh Kalash Set",
  //   price: 4950,
  //   image: "/images/product-kalash.png",
  //   category: "Puja",
  // },
  // {
  //   id: 15,
  //   name: "Airavata Elephant Duo",
  //   price: 7800,
  //   image: "/images/product-elephant.png",
  //   category: "Figurines",
  // },
  // {
  //   id: 16,
  //   name: "Utsav Thali Ensemble",
  //   price: 4200,
  //   image: "/images/product-thali.png",
  //   category: "Puja",
  // },
  // {
  //   id: 17,
  //   name: "Tandava Nataraja",
  //   price: 13600,
  //   image: "/images/product-nataraja.png",
  //   category: "Idols",
  // },
  // {
  //   id: 18,
  //   name: "Roshni Twin Candle Stand",
  //   price: 5100,
  //   image: "/images/product-candlestand.png",
  //   category: "Diyas & Lamps",
  // },
];

export function FeaturedProductsSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="shop" ref={ref} className="py-20 lg:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-brass text-xs uppercase tracking-[0.3em] mb-3 font-body">
            The Virasat Collection
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-4">
            Treasures in Brass
          </h2>
          <p className="text-muted-foreground text-base font-body max-w-xl">
            Each piece is hand-cast and engraved by master artisans — a heirloom for your home and your rituals.
          </p>
        </div>

        {/* Layout: Sidebar + Products */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Categories */}
          <div
            className={`lg:w-48 flex-shrink-0 lg:sticky lg:top-24 lg:self-start transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="flex flex-row lg:flex-col gap-0 border-t border-sage">
              {categories.map((category) => (
                <div key={category} className="border-b border-sage">
                  <button
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left py-4 px-2 text-sm transition-colors font-body ${
                      activeCategory === category
                        ? "text-maroon font-medium border-l-2 border-brass pl-3"
                        : "text-muted-foreground hover:text-maroon"
                    }`}
                  >
                    {category}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {filteredProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href="#"
                  className={`group transition-all duration-700 text-center ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  {/* Product Image */}
                  <div className="aspect-[4/5] relative overflow-hidden bg-warm-sand mb-4 rounded-lg">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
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
        </div>
      </div>
    </section>
  );
}
