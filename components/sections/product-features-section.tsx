'use client'

import { useScrollReveal } from '@/hooks/use-scroll-reveal'

export function ProductFeaturesSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal()
  const imageRef = null // Declare imageRef variable
  const offset = 0 // Declare offset variable

  const features = [
    {
      title: 'Cast by Hand',
      description: 'Every piece begins in the sand-casting pits of Moradabad and Pembarti, where molten brass is poured and coaxed into form by artisans whose families have practised the craft for generations.',
      image: '/images/feature-handcrafted.png'
    },
    {
      title: 'Recycled, Pure Brass',
      description: 'We work only in solid, recycled brass — no plating, no hollow shortcuts. A metal reborn again and again, honouring both our heritage and the earth.',
      image: '/images/feature-sustainable.png'
    },
    {
      title: 'Engraved with Meaning',
      description: 'Paisley, lotus and temple motifs are chiselled entirely by hand. Each engraving carries a story from our history, making no two pieces ever truly alike.',
      image: '/images/feature-heritage.png'
    }
  ]

  return (
    <section id="features" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <p 
            className={`text-brass text-xs uppercase tracking-[0.3em] mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Kala aur Karigari
          </p>
          <h2 
            className={`font-display text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Our Craft
          </h2>
          <p 
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            A devotion to heritage, from raw metal to the moment it lights your home
          </p>
        </div>

        {/* Features */}
        <div className="space-y-32">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              {/* Text - Left on even, right on odd */}
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <span className="font-display text-brass text-2xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-charcoal mt-2 mb-6">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Image - Right on even, left on odd */}
              <div 
                className={`aspect-[3/2] relative overflow-hidden rounded-2xl bg-warm-sand ${index % 2 === 1 ? 'md:order-1' : ''}`}
              >
                <img 
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
