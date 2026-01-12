import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Massage Services | Cedar Rapids, IA | Swedish, Deep Tissue, Sports",
  description: "Professional mobile massage services in Cedar Rapids. Swedish massage, deep tissue massage, sports massage, and couples massage delivered to your home. Book today!",
};

const services = [
  {
    id: "swedish",
    title: "Swedish Massage",
    description: "Our most popular service, Swedish massage uses long, flowing strokes, kneading, and circular movements to promote total body relaxation. This gentle yet effective technique improves circulation, eases muscle tension, and creates an overall sense of well-being.",
    benefits: [
      "Reduces stress and anxiety",
      "Improves blood circulation",
      "Relieves muscle tension",
      "Promotes better sleep",
      "Enhances mental clarity"
    ],
    duration: "60 or 90 minutes",
    ideal: "First-time clients, stress relief, general relaxation",
    icon: "🌿"
  },
  {
    id: "deep-tissue",
    title: "Deep Tissue Massage",
    description: "Deep tissue massage focuses on realigning deeper layers of muscles and connective tissue. Using slower strokes and more direct pressure, this technique is highly effective for chronic aches and pains, contracted areas such as stiff necks, upper backs, and sore shoulders.",
    benefits: [
      "Breaks up scar tissue",
      "Reduces chronic pain",
      "Improves range of motion",
      "Lowers blood pressure",
      "Speeds muscle recovery"
    ],
    duration: "60 or 90 minutes",
    ideal: "Chronic pain, injury recovery, tight muscles",
    icon: "💪"
  },
  {
    id: "sports",
    title: "Sports Massage",
    description: "Designed specifically for athletes and active individuals, sports massage combines various techniques to enhance athletic performance, prevent injury, and speed recovery. Whether you're preparing for competition or recovering from intense training, this targeted approach addresses your unique needs.",
    benefits: [
      "Prevents sports injuries",
      "Enhances flexibility",
      "Reduces muscle soreness",
      "Improves performance",
      "Accelerates recovery time"
    ],
    duration: "60 or 90 minutes",
    ideal: "Athletes, active individuals, pre/post-event",
    icon: "⚡"
  },
  {
    id: "couples",
    title: "Couples Massage at Home",
    description: "Experience the ultimate romantic indulgence with our couples massage service. Two licensed therapists arrive at your home simultaneously, allowing you and your partner to enjoy professional massage therapy side by side. Perfect for anniversaries, date nights, or simply reconnecting.",
    benefits: [
      "Shared relaxation experience",
      "Quality time together",
      "No post-massage driving",
      "Romantic atmosphere at home",
      "Customizable to each person"
    ],
    duration: "60 or 90 minutes",
    ideal: "Couples, anniversaries, special occasions",
    icon: "❤️"
  }
];

export default function ServicesPage() {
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
              <span>Services</span>
            </nav>
            <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-6">
              Mobile Massage Services
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Professional massage therapy delivered to your door in Cedar Rapids and surrounding areas. 
              Choose from our range of therapeutic services tailored to your needs.
            </p>
            <Link 
              href="/pricing"
              className="inline-flex items-center gap-2 text-[var(--color-gold)] font-semibold hover:gap-3 transition-all"
            >
              View in-home massage pricing
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div 
                key={service.id}
                id={service.id}
                className={`scroll-mt-24 grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="text-6xl mb-6 block">{service.icon}</span>
                  <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-[var(--color-warm-gray)] text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="px-4 py-2 bg-[var(--color-sand)] rounded-full text-sm font-medium text-[var(--color-charcoal)]">
                      {service.duration}
                    </span>
                    <span className="px-4 py-2 bg-[var(--color-sage)]/10 text-[var(--color-sage-dark)] rounded-full text-sm font-medium">
                      Best for: {service.ideal}
                    </span>
                  </div>
                  <Link 
                    href="/book"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30 transition-all duration-300"
                  >
                    Book {service.title}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
                
                <div className={`bg-white rounded-3xl p-8 shadow-lg ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="font-semibold text-xl text-[var(--color-charcoal)] mb-6 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    Benefits
                  </h3>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-[var(--color-terracotta)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-[var(--color-terracotta)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="text-[var(--color-warm-gray)]">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to homepage link */}
      <section className="py-12 bg-white border-t border-[var(--color-sand)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-[var(--color-warm-gray)]">
                Looking for{" "}
                <Link href="/" className="text-[var(--color-terracotta)] hover:underline font-medium">
                  mobile massage in Cedar Rapids
                </Link>
                ? We bring relaxation to you.
              </p>
            </div>
            <Link 
              href="/book"
              className="px-8 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[var(--color-terracotta)]/30 transition-all duration-300"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
