# Africlay — Connecting Africa to the World

The official production single-page marketing website for **Africlay**, a pan-African e-commerce marketplace connecting verified African artisans, farmers, fashion designers, and brands directly with buyers across the African continent and the global diaspora.

---

## Technical Architecture & Features

Built with modern web technologies and design principles:

- **Framework**: Next.js App Router (TypeScript)
- **UI Library**: Mantine v7 (`@mantine/core`, `@mantine/hooks`, `@mantine/form`)
- **Styling**: Mantine Built-in Theme System (`createTheme`) + Vanilla CSS Modules
- **Typography**: Google Fonts via `next/font` — **Space Grotesk** for display headings and **Inter** for body text
- **Animations**: Custom scroll-reveal intersection hook (`useFadeIn`) respecting `prefers-reduced-motion`
- **Responsive Layout**: Fluid layouts engineered with Mantine `Grid`, `SimpleGrid`, and `Drawer`

---

## Design System & Custom Theme

The application uses custom theme colors defined in [`lib/theme.ts`](lib/theme.ts):

- **Africlay Terracotta (`#C65D3A`)**: Primary warm terracotta accent palette representing African soil and craftsmanship.
- **Africlay Forest Green (`#1F6F43`)**: Vibrant natural green representing African agriculture, wealth, and growth.
- **Africlay Gold (`#D4A017`)**: Elegant gold accent representing ratings, verified sellers, and quality.
- **Charcoal Black & Off-white (`#2B2B2B` / `#F7F3E9`)**: Sleek modern brand palette with charcoal dark theme elements and off-white/cream light sections.

---

##  Included Homepage Sections

The application features 12 scrollable sections on a single homepage (`/`):

1. **Navigation Header (`Navbar.tsx`)**: Fixed blurred header (`backdropFilter: blur(12px)`), logo, smooth scroll navigation links, app store download CTA button, `useHeadroom` scroll behavior, and mobile hamburger drawer menu.
2. **Hero (`HeroSection.tsx`)**: Main value proposition banner, app store badges, "Start Selling" anchor link, interactive phone mockup frame preview, and animated text reveal.
3. **Trust & Verification Bar (`TrustBar.tsx`)**: Four key trust metrics highlighting identity verification, fast delivery, encrypted payments, and 24/7 support.
4. **About Africlay (`AboutSection.tsx`)**: Brand vision and story highlighting African production quality and cross-border trade empowerment.
5. **Category Showcase (`CategoriesSection.tsx`)**: Interactive grid featuring 6 product categories (Agriculture, Fashion, Crafts, Beauty, Home, Wholesale) with scale and border hover micro-interactions.
6. **How It Works (`HowItWorksSection.tsx`)**: Mantine `Tabs` component allowing visitors to toggle between 3-step processes for **Buyers** and **Sellers**.
7. **Platform Features (`FeaturesSection.tsx`)**: Grid of 6 core feature cards (Mobile-First App, Africlay Wallet, Live Delivery Tracking, Verified Sellers, Cross-Border Shipping, Ratings & Reviews) with staggered scroll-reveal animations.
8. **App Download Banner (`DownloadSection.tsx`)**: Full-width gradient call-to-action banner with universal QR download code block.
9. **Social Proof & Testimonials (`SocialProofSection.tsx`)**: Key platform metrics strip (50k+ products, 5k+ verified sellers, 4.8 star rating, 30 min dispatch) plus customer and merchant testimonials with flag badges.
10. **Seller Growth CTA (`SellerCTASection.tsx`)**: Merchant recruitment pitch highlighting wallet payouts and easy storefront setup.
11. **Newsletter Subscription (`NewsletterSection.tsx`)**: Email subscription form built with `@mantine/form` client-side validation and success confirmation.
12. **Site Footer (`Footer.tsx`)**: 4-column responsive footer with brand overview, platform links, company information, legal pages, social icons, and copyright.

---

##  File Structure

```text
├── app/
│   ├── globals.css         # Font variables, smooth scrolling, base resets
│   ├── layout.tsx          # Root layout with MantineProvider and Google Fonts
│   └── page.tsx            # Main page composing all 12 section components
├── components/
│   ├── Navbar.tsx          # Header with desktop/mobile navigation
│   ├── HeroSection.tsx     # Hero banner and mockup frame
│   ├── TrustBar.tsx        # Security metrics grid
│   ├── AboutSection.tsx    # Mission statement and category visuals
│   ├── CategoriesSection.tsx # Hoverable product category cards
│   ├── HowItWorksSection.tsx # Tabbed workflow for buyers & sellers
│   ├── FeaturesSection.tsx   # Staggered animated feature cards
│   ├── DownloadSection.tsx   # Gradient CTA banner and QR code
│   ├── SocialProofSection.tsx# Metrics counter and customer quotes
│   ├── SellerCTASection.tsx # Merchant recruitment section
│   ├── NewsletterSection.tsx# Email form with validation
│   └── Footer.tsx          # 4-column site footer
├── hooks/
│   └── useFadeIn.ts        # Intersection observer animation hook
├── lib/
│   ├── constants.ts        # App store URLs and color definitions
│   └── theme.ts            # Custom Mantine theme setup
└── public/
    └── logo.jpg            # Official Africlay brand logo
```

---

##  Getting Started

### Prerequisites

- Node.js `^18.17.0` or `>=20.0.0`
- `npm` or `yarn` / `pnpm`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/africlay/africlay-web.git
   cd africlay-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

##  Production Build

To verify and generate the production build:

```bash
npm run build
npm run start
```

---

##  License

© 2026 Africlay. All rights reserved.
