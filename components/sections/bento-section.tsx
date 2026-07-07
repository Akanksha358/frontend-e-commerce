'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'

const collections = [
  {
    name: 'Diyas & Lamps',
    tagline: 'Light every ritual',
    image: '/images/gallery-1.png',
    className: 'md:col-span-2 md:row-span-2',
    size: 'large',
  },
  {
    name: 'Sacred Idols',
    tagline: 'Divine forms in brass',
    image: '/images/product-ganesha.png',
    className: '',
    size: 'small',
  },
  {
    name: 'Urlis & Bowls',
    tagline: 'Floating blooms',
    image: '/images/product-urli.png',
    className: '',
    size: 'small',
  },
  {
    name: 'Puja Essentials',
    tagline: 'Thali, kalash & bells',
    image: '/images/product-thali.png',
    className: 'md:col-span-2',
    size: 'wide',
  },
]

export function BentoSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal()

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-warm-sand">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
              Sangraha
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal">
              Shop by Collection
            </h2>
          </div>
          <p
            className={`text-muted-foreground max-w-sm transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Curated families of handcrafted brass — find the piece that speaks to your home.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[220px] gap-5">
          {collections.map((collection, index) => (
            <Link
              key={collection.name}
              href="#shop"
              className={`group relative overflow-hidden rounded-2xl bg-ivory transition-all duration-1000 ${collection.className} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Image
                src={collection.image || '/placeholder.svg'}
                alt={collection.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-brass text-[11px] uppercase tracking-[0.25em] mb-1">
                      {collection.tagline}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl text-ivory">
                      {collection.name}
                    </h3>
                  </div>
                  <span className="w-10 h-10 shrink-0 rounded-full bg-ivory/15 border border-ivory/30 flex items-center justify-center text-ivory transition-colors group-hover:bg-brass group-hover:border-brass">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
