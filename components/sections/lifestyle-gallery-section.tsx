'use client'

import { useScrollReveal } from '@/hooks/use-scroll-reveal'

export function LifestyleGallerySection() {
  const { ref: sectionRef, isVisible } = useScrollReveal()

  const images = [
    { src: '/images/gallery-1.png', caption: 'Evening Aarti' },
    { src: '/images/gallery-2.png', caption: 'Welcome Corner' },
    { src: '/images/gallery-3.png', caption: 'The Home Mandir' },
    { src: '/images/gallery-4.png', caption: 'Everyday Grace' }
  ]

  return (
    <section id="lifestyle" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p 
            className={`text-brass text-xs uppercase tracking-[0.3em] mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Aapke Ghar Mein
          </p>
          <h2 
            className={`font-display text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6 transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            In Your Home
          </h2>
          <p 
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            See how our patrons bring the warmth of brass and heritage into their everyday spaces
          </p>
        </div>

        {/* Gallery Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Content Block */}
          <div 
            className={`lg:w-1/3 bg-maroon text-ivory p-12 flex flex-col justify-center rounded-2xl transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h3 className="font-display text-4xl mb-6 lg:text-6xl">
              Your Daily Rituals
            </h3>
            <p className="text-ivory/80 text-base leading-relaxed mb-8">
              We believe a home is built from small sacred moments — the lighting of a diya, the ring of a bell, the warmth of brass catching the evening sun.
            </p>
            <button className="border border-brass text-brass px-6 py-3 rounded-full hover:bg-brass hover:text-ivory transition-all duration-300 self-start uppercase tracking-widest text-xs">
              Explore More
            </button>
          </div>

          {/* Images Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.map((image, index) => (
              <div 
                key={index}
                className={`relative overflow-hidden rounded-2xl bg-warm-sand group transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: `${(index + 1) * 150}ms`,
                  aspectRatio: '3/4'
                }}
              >
                <img 
                  src={image.src || "/placeholder.svg"}
                  alt={image.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="font-display text-white text-2xl md:text-3xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div 
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-muted-foreground mb-6">Share your Virasat moments with us</p>
          <button className="border border-maroon text-maroon px-8 py-3 rounded-full hover:bg-maroon hover:text-ivory transition-all duration-300 uppercase tracking-widest text-xs">
            #VirasatAtHome
          </button>
        </div>
      </div>
    </section>
  )
}
