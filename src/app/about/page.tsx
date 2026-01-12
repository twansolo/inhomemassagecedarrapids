import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Mobile Massage Cedar Rapids | Licensed Therapists",
  description: "Learn about our licensed massage therapists in Cedar Rapids. Professional, insured, and dedicated to bringing relaxation to your home. Meet the Serenity Mobile Massage team.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-dots"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav className="text-white/70 text-sm mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span>About</span>
            </nav>
            <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-6">
              About Serenity Mobile Massage
            </h1>
            <p className="text-xl text-white/90">
              Bringing professional massage therapy to your doorstep in Cedar Rapids and surrounding areas since day one.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-[var(--color-warm-gray)] text-lg">
                <p>
                  Serenity Mobile Massage was founded with a simple belief: everyone deserves 
                  access to professional massage therapy without the hassle of travel, waiting 
                  rooms, or disrupting their busy schedules.
                </p>
                <p>
                  We recognized that many people in Cedar Rapids wanted the benefits of regular 
                  massage—stress relief, pain management, improved wellness—but couldn't always 
                  make it to a traditional spa or clinic.
                </p>
                <p>
                  Our solution? We come to you. Our licensed therapists bring everything needed 
                  for a complete, professional massage experience right to your home, office, or 
                  event space.
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-[var(--color-charcoal)] mb-6">
                Why We Do This
              </h3>
              <div className="space-y-6">
                {[
                  {
                    title: "Accessibility",
                    description: "Making professional massage accessible to everyone, including those with mobility challenges or demanding schedules."
                  },
                  {
                    title: "Personalization",
                    description: "Your home allows for a truly customized experience—your music, your temperature, your comfort zone."
                  },
                  {
                    title: "Community",
                    description: "Proudly serving the Cedar Rapids community and building lasting relationships with our clients."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--color-charcoal)] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[var(--color-warm-gray)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Our Values
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              The principles that guide every massage session we provide
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Professionalism",
                description: "Licensed, insured, and committed to the highest standards of care."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Compassion",
                description: "Treating every client with kindness, respect, and genuine care."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Reliability",
                description: "On time, every time. Your schedule matters to us."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Excellence",
                description: "Continuous learning and improvement in our craft."
              }
            ].map((value, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-[var(--color-cream)] rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] flex items-center justify-center text-white mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="font-semibold text-lg text-[var(--color-charcoal)] mb-2">
                  {value.title}
                </h3>
                <p className="text-[var(--color-warm-gray)] text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-charcoal)] to-[#1a1f20] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold mb-6">
                Licensed & Professional
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                All Serenity Mobile Massage therapists are fully licensed by the state of Iowa 
                and maintain current certifications in massage therapy. We carry comprehensive 
                liability insurance for your peace of mind.
              </p>
              
              <div className="space-y-4">
                {[
                  "Iowa Licensed Massage Therapists",
                  "Fully Insured (Liability & Professional)",
                  "Background Checked",
                  "CPR & First Aid Certified",
                  "Continuing Education Requirements Met"
                ].map((credential, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-sage)] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-300">{credential}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/10">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-2">
                  Your Safety Matters
                </h3>
                <p className="text-gray-400 mb-6">
                  We prioritize your comfort and safety in every session
                </p>
                <Link 
                  href="/book"
                  className="inline-block px-8 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
                >
                  Book with Confidence
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-[var(--color-warm-gray)] text-lg mb-8">
            Book your first{" "}
            <Link href="/" className="text-[var(--color-terracotta)] hover:underline font-medium">
              mobile massage in Cedar Rapids
            </Link>{" "}
            and discover why our clients choose in-home massage therapy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/book"
              className="px-10 py-4 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-bold rounded-full hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              Book Your Session
            </Link>
            <a 
              href="tel:+13195551234"
              className="px-10 py-4 border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-semibold rounded-full hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300 text-lg"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
