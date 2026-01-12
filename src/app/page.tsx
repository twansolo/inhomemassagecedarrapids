import Link from "next/link";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with H1 and first CTA */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 pattern-dots opacity-50"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-[var(--color-sage)]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-[var(--color-terracotta)]/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              {/* H1 - Main keyword target */}
              <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-charcoal)] leading-tight mb-6">
                Mobile & In-Home Massage in{" "}
                <span className="gradient-text">Cedar Rapids, IA</span>
              </h1>
              
              {/* H2 #1 - Immediate Value */}
              <h2 className="text-xl sm:text-2xl text-[var(--color-warm-gray)] mb-8 font-light">
                Professional Massage Therapy — We Come to You
              </h2>
              
              <p className="text-lg text-[var(--color-warm-gray)] mb-10 max-w-xl">
                Skip the drive, skip the waiting room. Experience therapeutic relaxation in the comfort of your own home with our licensed massage therapists.
              </p>
              
              {/* CTA Buttons - Above the fold */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/book" 
                  className="px-8 py-4 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full text-center hover:shadow-xl hover:shadow-[var(--color-terracotta)]/30 transform hover:-translate-y-1 transition-all duration-300 text-lg"
                >
                  Book a Mobile Massage
                </Link>
                <a 
                  href="tel:+13195551234" 
                  className="px-8 py-4 border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-semibold rounded-full text-center hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300 text-lg"
                >
                  Call Now
                </a>
              </div>
            </div>
            
            {/* Hero Image/Illustration */}
            <div className="relative hidden lg:block animate-fade-in-up delay-200">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] rounded-[3rem] transform rotate-3"></div>
                <div className="absolute inset-4 bg-[var(--color-sand)] rounded-[2.5rem] flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center animate-float">
                      <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <p className="font-[var(--font-playfair)] text-2xl text-[var(--color-charcoal)] font-semibold">
                      Relaxation at Your Door
                    </p>
                    <p className="text-[var(--color-warm-gray)] mt-2">
                      No travel. No stress. Just you.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #2 - Who This Is For */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Massage for Busy Professionals, Couples, and Recovery Clients
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Our mobile massage services are designed for those who value their time and well-being
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Busy Professionals",
                description: "Decompress after demanding workdays without adding another errand to your schedule"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Athletes & Recovery",
                description: "Speed up recovery and enhance performance with targeted sports massage techniques"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Couples at Home",
                description: "Share a relaxing massage experience together in the comfort of your own space"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Stress & Pain Relief",
                description: "Find lasting relief from chronic tension, headaches, and everyday stress"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="group p-8 bg-[var(--color-cream)] rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-xl text-[var(--color-charcoal)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--color-warm-gray)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #3 - Services */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Our Mobile Massage Services
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Choose from our range of professional{" "}
              <Link href="/services" className="text-[var(--color-terracotta)] hover:underline">
                mobile massage services
              </Link>{" "}
              tailored to your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                id: "swedish",
                title: "Swedish Massage",
                description: "Classic relaxation massage using long, flowing strokes to ease tension and promote overall wellness. Perfect for stress relief and first-time clients.",
                icon: "🌿"
              },
              {
                id: "deep-tissue",
                title: "Deep Tissue Massage",
                description: "Targeted pressure to release chronic muscle tension and knots. Ideal for those with persistent pain or recovering from injury.",
                icon: "💪"
              },
              {
                id: "sports",
                title: "Sports Massage",
                description: "Performance-focused techniques designed for athletes. Enhances flexibility, prevents injury, and accelerates recovery.",
                icon: "⚡"
              },
              {
                id: "couples",
                title: "Couples Massage at Home",
                description: "Share a relaxing experience with your partner in your own home. Two therapists provide simultaneous massages for a memorable experience.",
                icon: "❤️"
              }
            ].map((service, index) => (
              <Link 
                key={service.id}
                href={`/services#${service.id}`}
                className="group relative p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--color-terracotta)]/10 to-[var(--color-gold)]/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                <span className="text-4xl mb-4 block">{service.icon}</span>
                <h3 className="font-[var(--font-playfair)] text-2xl font-semibold text-[var(--color-charcoal)] mb-3 group-hover:text-[var(--color-terracotta)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[var(--color-warm-gray)] mb-4">
                  {service.description}
                </p>
                <span className="text-[var(--color-terracotta)] font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/services"
              className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
            >
              View all services
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* H2 #4 - Why Mobile Massage */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-charcoal)] to-[#1a1f20] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold mb-8">
                Why Choose In-Home Massage in Cedar Rapids?
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    title: "No Driving Required",
                    description: "Skip the commute. Your massage therapist comes directly to your door, so you can stay relaxed from start to finish."
                  },
                  {
                    title: "No Waiting Rooms",
                    description: "Your appointment starts when we arrive. No awkward lobbies, no delays, no wasted time."
                  },
                  {
                    title: "Personalized Experience",
                    description: "Your home, your music, your comfort level. Every session is tailored to your preferences and needs."
                  },
                  {
                    title: "Premium Convenience",
                    description: "After your massage, you're already home. No driving while drowsy—just pure relaxation."
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[var(--color-gold)] mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-300">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-terracotta)]/20 to-[var(--color-gold)]/20 rounded-3xl transform rotate-6"></div>
              <div className="relative bg-[var(--color-sand)]/10 backdrop-blur rounded-3xl p-8 border border-white/10">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-sage)]/20 rounded-full text-[var(--color-sage)] text-sm font-medium mb-6">
                    <span className="w-2 h-2 bg-[var(--color-sage)] rounded-full animate-pulse"></span>
                    Now Booking
                  </div>
                  <p className="font-[var(--font-playfair)] text-2xl font-semibold mb-4">
                    Ready to relax at home?
                  </p>
                  <p className="text-gray-300 mb-8">
                    Book your mobile massage today and experience the ultimate convenience.
                  </p>
                  <Link 
                    href="/book"
                    className="block w-full px-8 py-4 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full text-center hover:shadow-xl hover:shadow-[var(--color-terracotta)]/30 transition-all duration-300"
                  >
                    Book Your Session
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #5 - Service Area */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Serving Cedar Rapids and Surrounding Areas
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Our licensed massage therapists proudly serve the greater{" "}
              <Link href="/service-area" className="text-[var(--color-terracotta)] hover:underline">
                Cedar Rapids service area
              </Link>
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { city: "Cedar Rapids", primary: true },
              { city: "Marion", primary: false },
              { city: "Hiawatha", primary: false },
              { city: "Robins", primary: false }
            ].map((location, index) => (
              <div 
                key={index}
                className={`p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-2 ${
                  location.primary 
                    ? "bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] text-white shadow-lg shadow-[var(--color-terracotta)]/30" 
                    : "bg-[var(--color-cream)] text-[var(--color-charcoal)] hover:shadow-lg"
                }`}
              >
                <div className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center ${
                  location.primary ? "bg-white/20" : "bg-[var(--color-sage)]/10"
                }`}>
                  <svg className={`w-6 h-6 ${location.primary ? "text-white" : "text-[var(--color-sage)]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">{location.city}</h3>
                {location.primary && (
                  <span className="text-sm opacity-80">Primary Service Area</span>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              href="/service-area"
              className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
            >
              View full service area
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* H2 #6 - Trust & Safety */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Licensed, Insured, and Professional Care
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Your safety and comfort are our top priorities
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Licensed Therapists",
                description: "All our massage therapists are fully licensed in the state of Iowa with ongoing professional development."
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
                title: "Clean Equipment",
                description: "We bring freshly sanitized equipment to every appointment, including linens, tables, and all supplies."
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
                title: "Safety-First Approach",
                description: "Comprehensive background checks, professional liability insurance, and strict safety protocols for your peace of mind."
              }
            ].map((trust, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] flex items-center justify-center text-white mx-auto mb-6">
                  {trust.icon}
                </div>
                <h3 className="font-semibold text-xl text-[var(--color-charcoal)] mb-3">
                  {trust.title}
                </h3>
                <p className="text-[var(--color-warm-gray)]">
                  {trust.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #7 - Final CTA */}
      <section className="py-20 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full pattern-lines"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Book a Mobile Massage in Cedar Rapids Today
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            Experience the convenience of professional massage therapy in your own home. 
            Schedule your appointment now and start your journey to relaxation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/book"
              className="px-10 py-4 bg-white text-[var(--color-terracotta)] font-bold rounded-full text-center hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              Request Appointment
            </Link>
            <a 
              href="tel:+13195551234"
              className="px-10 py-4 border-2 border-white text-white font-semibold rounded-full text-center hover:bg-white hover:text-[var(--color-terracotta)] transition-all duration-300 text-lg"
            >
              Call (319) 555-1234
            </a>
          </div>
          
          <p className="mt-8 text-white/70 text-sm">
            Serving Cedar Rapids, Marion, Hiawatha, and Robins
          </p>
        </div>
      </section>
    </div>
  );
}
