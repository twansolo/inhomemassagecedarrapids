# Serenity Mobile Massage - Cedar Rapids, IA

A professional mobile massage therapy website built with Next.js 16, TypeScript, and Tailwind CSS. Optimized for SEO and conversions.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Site Structure

```
/                   # Homepage with complete H1/H2 SEO structure
├── /services       # Mobile massage services (Swedish, Deep Tissue, Sports, Couples)
├── /pricing        # Transparent pricing with session rates
├── /service-area   # Cedar Rapids, Marion, Hiawatha, Robins
├── /about          # About the business, credentials, values
└── /book           # Appointment request form
```

## 🎯 SEO Structure (Homepage)

| Heading | Content | Purpose |
|---------|---------|---------|
| H1 | Mobile & In-Home Massage in Cedar Rapids, IA | Primary keyword target |
| H2 #1 | Professional Massage Therapy — We Come to You | Immediate value prop |
| H2 #2 | Massage for Busy Professionals, Couples, and Recovery Clients | Target audience |
| H2 #3 | Our Mobile Massage Services | Service overview |
| H2 #4 | Why Choose In-Home Massage in Cedar Rapids? | Benefits |
| H2 #5 | Serving Cedar Rapids and Surrounding Areas | Service area |
| H2 #6 | Licensed, Insured, and Professional Care | Trust signals |
| H2 #7 | Book a Mobile Massage in Cedar Rapids Today | CTA |

## 🔗 Internal Linking Strategy

### Homepage (/)
- Links to: `/services`, `/pricing`, `/service-area`, `/book`
- Anchor text: "mobile massage services", "Cedar Rapids service area"

### Services (/services)
- Links to: Homepage (anchor: "mobile massage in Cedar Rapids"), `/pricing`, `/book`
- Each service links to `/book`

### Pricing (/pricing)
- Links to: Homepage (anchor: "in-home massage Cedar Rapids"), `/book`

### Service Area (/service-area)
- Links to: Homepage, `/book`

### About (/about)
- Links to: Homepage, `/book`

### Footer (all pages)
- Mobile Massage Cedar Rapids → Homepage
- Services, Pricing, Book Now
- Individual service links

## 🎨 Design System

### Colors
- **Cream** (#FDF8F3) - Background
- **Sand** (#E8DFD5) - Secondary background
- **Terracotta** (#C67B5C) - Primary accent
- **Gold** (#D4A574) - Secondary accent
- **Sage** (#7D9978) - Trust/health
- **Charcoal** (#2D3436) - Text

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Outfit (sans-serif)

## 📱 Features

- ✅ Fully responsive design
- ✅ Mobile hamburger navigation
- ✅ Animated interactions
- ✅ Booking form with validation
- ✅ SEO-optimized meta tags
- ✅ Internal linking for SEO
- ✅ Accessible (ARIA labels, semantic HTML)
- ✅ Fast loading (Next.js optimization)

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Fonts**: Google Fonts (Playfair Display, Outfit)

## 📞 Placeholder Information

Update these placeholders before launch:
- Phone number: (319) 555-1234
- Actual business name if different
- Real booking system integration
- Analytics tracking (Google Analytics, etc.)

## 📄 License

Private - All rights reserved
