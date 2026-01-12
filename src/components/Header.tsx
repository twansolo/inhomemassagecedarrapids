"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-cream)]/95 backdrop-blur-sm border-b border-[var(--color-sand)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="font-[var(--font-playfair)] text-xl font-semibold text-[var(--color-charcoal)]">
                Serenity Mobile
              </span>
              <span className="block text-xs text-[var(--color-warm-gray)] tracking-wider uppercase">
                Massage Therapy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/services" 
              className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium"
            >
              Services
            </Link>
            <Link 
              href="/pricing" 
              className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium"
            >
              Pricing
            </Link>
            <Link 
              href="/service-area" 
              className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium"
            >
              Service Area
            </Link>
            <Link 
              href="/about" 
              className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium"
            >
              About
            </Link>
            <Link 
              href="/book" 
              className="px-6 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30 transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[var(--color-charcoal)]"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-sand)]">
            <div className="flex flex-col gap-4">
              <Link 
                href="/services" 
                className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                href="/pricing" 
                className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link 
                href="/service-area" 
                className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Service Area
              </Link>
              <Link 
                href="/about" 
                className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/book" 
                className="px-6 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full text-center hover:shadow-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
