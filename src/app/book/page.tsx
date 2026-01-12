"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  { id: "swedish", name: "Swedish Massage", price60: 95, price90: 135 },
  { id: "deep-tissue", name: "Deep Tissue Massage", price60: 105, price90: 145 },
  { id: "sports", name: "Sports Massage", price60: 105, price90: 145 },
  { id: "couples", name: "Couples Massage", price60: 190, price90: 270 },
];

export default function BookPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    duration: "60",
    preferredDate: "",
    preferredTime: "",
    address: "",
    city: "Cedar Rapids",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-20 min-h-screen bg-[var(--color-cream)] flex items-center justify-center">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-sage-dark)] flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-[var(--font-playfair)] text-3xl font-bold text-[var(--color-charcoal)] mb-4">
            Request Received!
          </h1>
          <p className="text-[var(--color-warm-gray)] text-lg mb-8">
            Thank you for your booking request. We'll contact you within 24 hours to confirm your appointment.
          </p>
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[var(--color-terracotta)] to-[var(--color-gold)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-lines"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav className="text-white/70 text-sm mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span>Book</span>
            </nav>
            <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl font-bold mb-4">
              Book Your Mobile Massage
            </h1>
            <p className="text-xl text-white/90">
              Schedule your in-home massage session in Cedar Rapids. We'll contact you to confirm availability.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-lg">
                <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-[var(--color-charcoal)] mb-8">
                  Request an Appointment
                </h2>
                
                {/* Contact Info */}
                <div className="mb-8">
                  <h3 className="font-semibold text-[var(--color-charcoal)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[var(--color-terracotta)] text-white flex items-center justify-center text-sm">1</span>
                    Contact Information
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all"
                        placeholder="(319) 555-1234"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Service Selection */}
                <div className="mb-8">
                  <h3 className="font-semibold text-[var(--color-charcoal)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[var(--color-terracotta)] text-white flex items-center justify-center text-sm">2</span>
                    Service Selection
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Service Type *
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Duration *
                      </label>
                      <select
                        name="duration"
                        required
                        value={formData.duration}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all bg-white"
                      >
                        <option value="60">60 Minutes</option>
                        <option value="90">90 Minutes</option>
                        <option value="120">120 Minutes</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                {/* Date & Time */}
                <div className="mb-8">
                  <h3 className="font-semibold text-[var(--color-charcoal)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[var(--color-terracotta)] text-white flex items-center justify-center text-sm">3</span>
                    Preferred Date & Time
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        required
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Preferred Time *
                      </label>
                      <select
                        name="preferredTime"
                        required
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select a time</option>
                        <option value="9:00 AM">9:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="1:00 PM">1:00 PM</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="3:00 PM">3:00 PM</option>
                        <option value="4:00 PM">4:00 PM</option>
                        <option value="5:00 PM">5:00 PM</option>
                        <option value="6:00 PM">6:00 PM</option>
                        <option value="7:00 PM">7:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-warm-gray)] mt-2">
                    We'll confirm availability and contact you if your preferred time isn't available.
                  </p>
                </div>
                
                {/* Location */}
                <div className="mb-8">
                  <h3 className="font-semibold text-[var(--color-charcoal)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[var(--color-terracotta)] text-white flex items-center justify-center text-sm">4</span>
                    Session Location
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all"
                        placeholder="123 Main Street"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                        City *
                      </label>
                      <select
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all bg-white"
                      >
                        <option value="Cedar Rapids">Cedar Rapids</option>
                        <option value="Marion">Marion</option>
                        <option value="Hiawatha">Hiawatha</option>
                        <option value="Robins">Robins</option>
                        <option value="Other">Other (please specify in notes)</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                {/* Additional Notes */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20 outline-none transition-all resize-none"
                    placeholder="Any specific areas of focus, injuries we should know about, or other requests..."
                  />
                </div>
                
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-bold rounded-full hover:shadow-xl hover:shadow-[var(--color-terracotta)]/30 transform hover:-translate-y-1 transition-all duration-300 text-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    "Request Appointment"
                  )}
                </button>
                
                <p className="text-sm text-[var(--color-warm-gray)] text-center mt-4">
                  By submitting, you agree to our cancellation policy. We require 24-hour notice for cancellations.
                </p>
              </form>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                {/* Quick Contact */}
                <div className="bg-gradient-to-br from-[var(--color-charcoal)] to-[#1a1f20] text-white rounded-3xl p-8 mb-6">
                  <h3 className="font-[var(--font-playfair)] text-xl font-bold mb-4">
                    Prefer to Call?
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Speak directly with us to book your appointment or ask questions.
                  </p>
                  <a 
                    href="tel:+13195551234"
                    className="block w-full px-6 py-3 bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-gold)] text-white font-semibold rounded-full text-center hover:shadow-lg transition-all duration-300"
                  >
                    (319) 555-1234
                  </a>
                </div>
                
                {/* What to Expect */}
                <div className="bg-white rounded-3xl p-8 shadow-lg">
                  <h3 className="font-[var(--font-playfair)] text-xl font-bold text-[var(--color-charcoal)] mb-6">
                    What to Expect
                  </h3>
                  <div className="space-y-4">
                    {[
                      "We'll confirm your booking within 24 hours",
                      "Therapist arrives 10-15 minutes early for setup",
                      "We bring everything needed: table, linens, oils",
                      "Payment collected at time of service"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-[var(--color-sage)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-[var(--color-warm-gray)] text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Trust Badges */}
                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <span className="px-4 py-2 bg-[var(--color-sand)] rounded-full text-sm text-[var(--color-charcoal)]">
                    ✓ Licensed
                  </span>
                  <span className="px-4 py-2 bg-[var(--color-sand)] rounded-full text-sm text-[var(--color-charcoal)]">
                    ✓ Insured
                  </span>
                  <span className="px-4 py-2 bg-[var(--color-sand)] rounded-full text-sm text-[var(--color-charcoal)]">
                    ✓ Background Checked
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
