import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Massage Pricing | Cedar Rapids, IA | In-Home Massage Rates",
  description: "Transparent pricing for mobile massage services in Cedar Rapids. Swedish, deep tissue, sports, and couples massage rates. No hidden fees. Book your in-home massage today!",
};

const pricingTiers = [
  {
    name: "60-Minute Session",
    description: "Perfect for targeted areas or maintenance",
    prices: [
      { service: "Swedish Massage", price: 95 },
      { service: "Deep Tissue Massage", price: 105 },
      { service: "Sports Massage", price: 105 },
      { service: "Couples Massage", price: 190, note: "per couple" }
    ],
    popular: false
  },
  {
    name: "90-Minute Session",
    description: "Full body treatment with extra attention",
    prices: [
      { service: "Swedish Massage", price: 135 },
      { service: "Deep Tissue Massage", price: 145 },
      { service: "Sports Massage", price: 145 },
      { service: "Couples Massage", price: 270, note: "per couple" }
    ],
    popular: true
  },
  {
    name: "120-Minute Session",
    description: "Ultimate relaxation experience",
    prices: [
      { service: "Swedish Massage", price: 170 },
      { service: "Deep Tissue Massage", price: 185 },
      { service: "Sports Massage", price: 185 },
      { service: "Couples Massage", price: 350, note: "per couple" }
    ],
    popular: false
  }
];

const packages = [
  {
    name: "Monthly Wellness",
    sessions: "4 sessions",
    discount: "10% off",
    description: "One massage per week for consistent self-care",
    savings: "Save up to $58"
  },
  {
    name: "Quarterly Package",
    sessions: "6 sessions",
    discount: "15% off",
    description: "Flexible scheduling over 3 months",
    savings: "Save up to $130"
  },
  {
    name: "Couples Series",
    sessions: "4 couples sessions",
    discount: "12% off",
    description: "Monthly date night massage experience",
    savings: "Save up to $130"
  }
];

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-lines"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav className="text-white/70 text-sm mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span>Pricing</span>
            </nav>
            <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-6">
              In-Home Massage Pricing
            </h1>
            <p className="text-xl text-white/90">
              Transparent pricing with no hidden fees. Our rates include travel to your location 
              within our service area, professional equipment, and premium massage products.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Session Rates
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Choose your preferred session length. Longer sessions allow for more thorough 
              treatment and deeper relaxation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index}
                className={`relative rounded-3xl p-8 ${
                  tier.popular 
                    ? "bg-gradient-to-br from-[var(--color-charcoal)] to-[#1a1f20] text-white shadow-2xl scale-105"
                    : "bg-white shadow-lg"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className={`font-[var(--font-playfair)] text-2xl font-bold mb-2 ${
                  tier.popular ? "text-white" : "text-[var(--color-charcoal)]"
                }`}>
                  {tier.name}
                </h3>
                <p className={tier.popular ? "text-gray-400 mb-8" : "text-[var(--color-warm-gray)] mb-8"}>
                  {tier.description}
                </p>
                
                <div className="space-y-4">
                  {tier.prices.map((item, i) => (
                    <div key={i} className={`flex justify-between items-center py-3 border-b ${
                      tier.popular ? "border-gray-700" : "border-[var(--color-sand)]"
                    }`}>
                      <span className={tier.popular ? "text-gray-300" : "text-[var(--color-warm-gray)]"}>
                        {item.service}
                        {item.note && (
                          <span className={`text-xs ml-1 ${tier.popular ? "text-gray-500" : "text-[var(--color-warm-gray)]/60"}`}>
                            ({item.note})
                          </span>
                        )}
                      </span>
                      <span className={`font-bold text-lg ${
                        tier.popular ? "text-[var(--color-gold)]" : "text-[var(--color-terracotta)]"
                      }`}>
                        ${item.price}
                      </span>
                    </div>
                  ))}
                </div>
                
                <Link 
                  href="/book"
                  className={`block w-full mt-8 px-6 py-4 rounded-full text-center font-semibold transition-all duration-300 ${
                    tier.popular 
                      ? "bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30"
                      : "bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90"
                  }`}
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Deals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Package Deals
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Commit to your wellness journey and save. Packages can be applied to any service type.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className="p-8 bg-[var(--color-cream)] rounded-3xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-xl text-[var(--color-charcoal)]">
                    {pkg.name}
                  </h3>
                  <span className="px-3 py-1 bg-[var(--color-sage)] text-white text-sm font-semibold rounded-full">
                    {pkg.discount}
                  </span>
                </div>
                <p className="text-[var(--color-terracotta)] font-bold text-lg mb-2">
                  {pkg.sessions}
                </p>
                <p className="text-[var(--color-warm-gray)] mb-4">
                  {pkg.description}
                </p>
                <p className="text-[var(--color-sage-dark)] font-medium">
                  {pkg.savings}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-8">
                What's Included in Every Session
              </h2>
              
              <div className="space-y-6">
                {[
                  "Travel to your location (within service area)",
                  "Professional massage table setup",
                  "Fresh, sanitized linens",
                  "Premium massage oils and lotions",
                  "Customized pressure and technique",
                  "Pre-session consultation",
                  "Post-massage self-care recommendations"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-sage)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[var(--color-charcoal)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-[var(--color-charcoal)] mb-6">
                Ready to Book?
              </h3>
              <p className="text-[var(--color-warm-gray)] mb-8">
                Experience the convenience of{" "}
                <Link href="/" className="text-[var(--color-terracotta)] hover:underline font-medium">
                  in-home massage Cedar Rapids
                </Link>{" "}
                residents trust. Schedule your appointment today.
              </p>
              
              <div className="space-y-4">
                <Link 
                  href="/book"
                  className="block w-full px-6 py-4 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full text-center hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30 transition-all duration-300"
                >
                  Request Appointment
                </Link>
                <a 
                  href="tel:+13195551234"
                  className="block w-full px-6 py-4 border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-semibold rounded-full text-center hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
                >
                  Call (319) 555-1234
                </a>
              </div>
              
              <p className="mt-6 text-sm text-[var(--color-warm-gray)] text-center">
                Questions? We're happy to help customize a package for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-12 text-center">
            Pricing FAQ
          </h2>
          
          <div className="space-y-6">
            {[
              {
                q: "Is there a travel fee?",
                a: "No! Travel is included in our pricing for all locations within our service area (Cedar Rapids, Marion, Hiawatha, and Robins)."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept cash, credit cards, debit cards, and HSA/FSA cards. Payment is collected at the time of service."
              },
              {
                q: "Do you offer gift certificates?",
                a: "Yes! Gift certificates are available in any denomination and make wonderful gifts. Contact us to purchase."
              },
              {
                q: "What's your cancellation policy?",
                a: "We require 24-hour notice for cancellations. Late cancellations or no-shows may be subject to a fee."
              }
            ].map((faq, index) => (
              <div key={index} className="p-6 bg-[var(--color-cream)] rounded-2xl">
                <h3 className="font-semibold text-lg text-[var(--color-charcoal)] mb-2">
                  {faq.q}
                </h3>
                <p className="text-[var(--color-warm-gray)]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
