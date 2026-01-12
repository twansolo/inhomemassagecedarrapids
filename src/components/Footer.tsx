import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal)] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <span className="font-[var(--font-playfair)] text-xl font-semibold">
                  Serenity Mobile
                </span>
                <span className="block text-xs text-gray-400 tracking-wider uppercase">
                  Massage Therapy
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional <Link href="/" className="text-[var(--color-gold)] hover:underline">mobile massage in Cedar Rapids</Link> delivered to your doorstep. Relaxation has never been more convenient.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[var(--color-gold)]">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/service-area" className="text-gray-400 hover:text-white transition-colors">
                  Service Area
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[var(--color-gold)]">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services#swedish" className="text-gray-400 hover:text-white transition-colors">
                  Swedish Massage
                </Link>
              </li>
              <li>
                <Link href="/services#deep-tissue" className="text-gray-400 hover:text-white transition-colors">
                  Deep Tissue Massage
                </Link>
              </li>
              <li>
                <Link href="/services#sports" className="text-gray-400 hover:text-white transition-colors">
                  Sports Massage
                </Link>
              </li>
              <li>
                <Link href="/services#couples" className="text-gray-400 hover:text-white transition-colors">
                  Couples Massage
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & CTA */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[var(--color-gold)]">Book Now</h3>
            <div className="space-y-4">
              <Link 
                href="/book" 
                className="block w-full px-6 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full text-center hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30 transition-all duration-300"
              >
                Request Appointment
              </Link>
              <a 
                href="tel:+13195551234" 
                className="block w-full px-6 py-3 border-2 border-[var(--color-gold)] text-[var(--color-gold)] font-semibold rounded-full text-center hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-all duration-300"
              >
                Call (319) 555-1234
              </a>
            </div>
            <div className="mt-6 text-gray-400 text-sm">
              <p>Serving Cedar Rapids, Marion,</p>
              <p>Hiawatha & Robins, Iowa</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Serenity Mobile Massage. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span>Licensed & Insured</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>Cedar Rapids, IA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
