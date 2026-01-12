import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Massage Service Area | Cedar Rapids, Marion, Hiawatha, Robins",
  description: "Mobile massage service area in Cedar Rapids, IA. Serving Marion, Hiawatha, Robins, and surrounding areas. Professional in-home massage therapy delivered to your door.",
};

const serviceAreas = [
  {
    name: "Cedar Rapids",
    description: "Our primary service area. We cover all neighborhoods throughout Cedar Rapids including downtown, the west side, the east side, and everywhere in between.",
    primary: true,
    neighborhoods: ["Downtown", "Northwest", "Northeast", "Southwest", "Southeast", "College Hill", "Wellington Heights"]
  },
  {
    name: "Marion",
    description: "Full service coverage throughout Marion. Convenient in-home massage for all Marion residents.",
    primary: false,
    neighborhoods: ["Downtown Marion", "Indian Creek", "Lowe Park Area", "Squaw Creek"]
  },
  {
    name: "Hiawatha",
    description: "Complete coverage of Hiawatha and surrounding neighborhoods. We bring relaxation to your door.",
    primary: false,
    neighborhoods: ["Downtown Hiawatha", "Residential Areas", "Clark Park Area"]
  },
  {
    name: "Robins",
    description: "Serving all of Robins with professional mobile massage services.",
    primary: false,
    neighborhoods: ["All Areas"]
  }
];

export default function ServiceAreaPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-charcoal)] to-[#1a1f20] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pattern-dots"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav className="text-gray-400 text-sm mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span>Service Area</span>
            </nav>
            <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-6">
              Mobile Massage Service Area
            </h1>
            <p className="text-xl text-gray-300">
              Professional in-home massage therapy serving Cedar Rapids, Marion, Hiawatha, 
              Robins, and the greater Linn County area.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas Grid */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Areas We Serve
            </h2>
            <p className="text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">
              Our licensed massage therapists travel to your location within our service area. 
              No extra travel fees for these communities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {serviceAreas.map((area, index) => (
              <div 
                key={index}
                className={`rounded-3xl p-8 ${
                  area.primary 
                    ? "bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] text-white col-span-full md:col-span-1"
                    : "bg-white"
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    area.primary ? "bg-white/20" : "bg-[var(--color-sage)]/10"
                  }`}>
                    <svg className={`w-6 h-6 ${area.primary ? "text-white" : "text-[var(--color-sage)]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={`font-[var(--font-playfair)] text-2xl font-bold mb-2 ${
                      area.primary ? "text-white" : "text-[var(--color-charcoal)]"
                    }`}>
                      {area.name}
                      {area.primary && (
                        <span className="ml-3 text-sm font-normal bg-white/20 px-3 py-1 rounded-full">
                          Primary Area
                        </span>
                      )}
                    </h3>
                    <p className={area.primary ? "text-white/90" : "text-[var(--color-warm-gray)]"}>
                      {area.description}
                    </p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <p className={`text-sm font-medium mb-3 ${area.primary ? "text-white/80" : "text-[var(--color-charcoal)]"}`}>
                    Neighborhoods served:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {area.neighborhoods.map((neighborhood, i) => (
                      <span 
                        key={i}
                        className={`px-3 py-1 rounded-full text-sm ${
                          area.primary 
                            ? "bg-white/20 text-white"
                            : "bg-[var(--color-sand)] text-[var(--color-charcoal)]"
                        }`}
                      >
                        {neighborhood}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder / Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-6">
                The Convenience of Mobile Massage
              </h2>
              <p className="text-[var(--color-warm-gray)] text-lg mb-6">
                When you choose{" "}
                <Link href="/" className="text-[var(--color-terracotta)] hover:underline font-medium">
                  mobile massage in Cedar Rapids
                </Link>
                , you're choosing ultimate convenience. We bring everything needed for your session:
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Professional massage table",
                  "Fresh, clean linens",
                  "Premium massage oils",
                  "Relaxing music (optional)",
                  "Face rest and bolsters"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-sage)] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[var(--color-charcoal)]">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href="/book"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30 transition-all duration-300"
              >
                Book in Your Area
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            
            {/* Visual Map Area */}
            <div className="relative">
              <div className="aspect-square bg-[var(--color-cream)] rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-30 pattern-dots"></div>
                
                {/* Simplified visual representation */}
                <div className="relative h-full flex items-center justify-center">
                  <div className="text-center">
                    {/* Central marker - Cedar Rapids */}
                    <div className="relative">
                      <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] flex items-center justify-center animate-pulse">
                        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      
                      {/* Surrounding cities */}
                      <div className="absolute -top-4 -right-16 px-3 py-1 bg-[var(--color-sage)] text-white text-sm rounded-full">
                        Marion
                      </div>
                      <div className="absolute top-8 -left-20 px-3 py-1 bg-[var(--color-sage)] text-white text-sm rounded-full">
                        Hiawatha
                      </div>
                      <div className="absolute -bottom-2 right-0 px-3 py-1 bg-[var(--color-sage)] text-white text-sm rounded-full">
                        Robins
                      </div>
                    </div>
                    
                    <p className="font-[var(--font-playfair)] text-2xl font-bold text-[var(--color-charcoal)] mt-8">
                      Cedar Rapids
                    </p>
                    <p className="text-[var(--color-warm-gray)]">
                      & Surrounding Areas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Not in our area? */}
      <section className="py-16 bg-[var(--color-sand)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[var(--color-charcoal)] mb-4">
            Not Sure If We Service Your Area?
          </h2>
          <p className="text-[var(--color-warm-gray)] mb-6">
            If you're located just outside our listed service areas, please contact us! 
            We may be able to accommodate your location for a small travel fee.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+13195551234"
              className="px-8 py-3 bg-[var(--color-charcoal)] text-white font-semibold rounded-full hover:bg-[var(--color-charcoal)]/90 transition-all duration-300"
            >
              Call (319) 555-1234
            </a>
            <Link 
              href="/book"
              className="px-8 py-3 border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-semibold rounded-full hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
            >
              Request Info
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
