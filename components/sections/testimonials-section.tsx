"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "The peacock diya sits at the heart of our pooja room. Its craftsmanship is exquisite — it feels like an heirloom, not a purchase.",
    author: "Meera Nair",
    role: "Interior Designer",
    location: "Kochi, Kerala",
  },
  {
    id: 2,
    quote: "You can feel the weight of real, solid brass and the care in every engraving. Virasat has brought our heritage back into our home.",
    author: "Arjun Mehta",
    role: "Architect",
    location: "Jaipur, Rajasthan",
  },
  {
    id: 3,
    quote: "I gifted the urli to my mother for Diwali. She was moved to tears — it reminded her of her grandmother's home. Truly special.",
    author: "Priya Deshmukh",
    role: "Photographer",
    location: "Pune, Maharashtra",
  },
];

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" ref={ref} className="py-20 lg:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm text-brass uppercase tracking-[0.3em] mb-4 font-body">
            Our Patrons
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-charcoal">
            Cherished in Homes Across India
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div
          className={`relative transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Quote */}
          <div className="relative min-h-[280px] flex items-center justify-center text-center px-8 lg:px-20">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
                  activeIndex === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <div className="text-brass font-display text-6xl leading-none mb-4" aria-hidden="true">
                  &ldquo;
                </div>
                <blockquote className="mb-8">
                  <p className="font-display text-2xl md:text-3xl lg:text-4xl text-charcoal leading-relaxed max-w-4xl italic">
                    {testimonial.quote}
                  </p>
                </blockquote>
                <footer>
                  <p className="text-maroon font-medium mb-1">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground font-body">
                    {testimonial.role} — {testimonial.location}
                  </p>
                </footer>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              type="button"
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-[#E5E5E5] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "bg-[#1A1A1A] w-6"
                      : "bg-[#E5E5E5] hover:bg-[#737373]"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-[#E5E5E5] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
