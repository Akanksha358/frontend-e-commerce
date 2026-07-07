"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#shop", label: "The Collection" },
    { href: "#features", label: "Our Craft" },
    { href: "#lifestyle", label: "In Your Home" },
    { href: "#testimonials", label: "Patrons" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] pointer-events-none">
      <nav
        className={`max-w-6xl mx-auto mt-6 px-4 pointer-events-auto transition-all duration-500 ${
          mobileMenuOpen ? "" : "rounded-full"
        } ${
          isScrolled
            ? "bg-ivory/85 backdrop-blur-xl shadow-lg shadow-maroon/10 border border-sage/60"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-14 px-2">
          {/* Logo */}
          <Link
            href="#"
            className={`flex flex-col leading-none transition-colors duration-500 ${
              isScrolled ? "text-maroon" : "text-ivory"
            }`}
          >
            <span className="font-display text-2xl tracking-[0.3em] pl-1">VIRASAT</span>
            <span
              className={`text-[9px] tracking-[0.35em] uppercase mt-0.5 pl-1 ${
                isScrolled ? "text-brass" : "text-ivory/70"
              }`}
            >
              Brass Heritage
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-xs uppercase tracking-widest transition-colors duration-500 ${
                  isScrolled
                    ? "text-charcoal hover:text-brass"
                    : "text-ivory/90 hover:text-ivory"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Cart + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-colors duration-500 ${
                isScrolled
                  ? "bg-maroon text-ivory hover:bg-charcoal"
                  : "bg-ivory/15 text-ivory hover:bg-ivory/25 border border-ivory/30"
              }`}
              aria-label="Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              Cart
            </button>

            <button
              type="button"
              className={`md:hidden p-2 rounded-full transition-colors duration-500 ${
                isScrolled
                  ? "hover:bg-warm-sand text-maroon"
                  : "hover:bg-ivory/10 text-ivory"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-8 border-t border-sage/60 bg-ivory rounded-b-3xl">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-display text-3xl text-maroon hover:text-brass transition-colors px-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
