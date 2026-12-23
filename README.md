# Indo Herbals (Aloe Vera Shoppee) - E-Commerce Platform

A production-grade fullstack E-Commerce application for **Indo Herbals** (`https://indoherbals.in`), reverse-engineered and built with **Next.js 14 (App Router)**, **Node.js**, **React**, and **Tailwind CSS**, featuring comprehensive SEO and schema markup.

---

## 🌿 Brand Background & Origin (Nagpur, Maharashtra)
- **Brand:** Indo Herbals (Aloe Vera Shoppee)
- **Founder & Formulator:** Mrs. Shachi Mallick
- **Established:** 2009 (Operating for 15+ years)
- **Flagship Location:** Plot No. 46/47, Ujwal Co-op Housing Society, Baji Prabhu Nagar, Ram Nagar, Nagpur, Maharashtra - 440010
- **Philosophy:** 100% farm-grown Aloe Barbadensis Miller leaves, cold-stabilized extraction, and classical Ayurvedic tailams without harsh sulfates, artificial parabens, or synthetic dyes.

---

## 🚀 Key Features

### 1. High-Performance Frontend (Next.js 14 App Router)
- **Ayurvedic Aesthetics:** Elegant palette with deep forest green (`#0d1f11`), gold accents (`#c89b3c`), and warm ivory sand backgrounds.
- **Dynamic Catalog:** 14 authentic formulations across 6 categories (Herbal Gels, Ayurvedic Skincare, Haircare & Henna, Healthcare & Juices, Combos & Kits, Pain Relief).
- **Instant Search:** Live debounced search modal with instant product previews.
- **Product Filter Suite:** Filter by Category, Price Range (Under ₹200, ₹200-₹350, ₹350+), In-Stock status, and Sort by Price / Rating / Name.
- **Interactive Cart Drawer & Cart Page:** 
  - Dynamic Free Delivery progress meter (Free shipping above ₹500).
  - Promo coupon discount engine (`AYUR10` for 10% off, `HERBAL20` for 20% off >₹1000, `FIRST50` for flat ₹50 off).
  - LocalStorage persistence.
- **Wishlist System:** One-click save to wishlist and "Move to Basket".
- **Multi-Step Checkout:** Form with address validation, PIN code support, and payment selection (Cash on Delivery, Instant UPI QR, Credit/Debit cards).
- **Order Confirmation & Invoicing:** Printable order receipts with live fulfillment timeline (BlueDart / Delhivery tracking).
- **Admin Management Panel (`/admin`):** Sales metrics (Revenue, Orders, AOV), inventory stock status toggling, and live order status management.

### 2. Dual Backend Architecture (Node.js)
1. **Integrated Next.js Node.js API Routes (`/api/...`):**
   - `GET /api/products` & `POST /api/products`: Full catalog query with filtering, sorting, and pagination.
   - `GET /api/products/:id` & `PUT /api/products/:id`: Single product lookup and updates.
   - `GET /api/categories`: Category taxonomy.
   - `POST /api/orders`: Order creation, validation, and simulated tax invoice generation.
   - `POST /api/coupons`: Coupon code validation engine.
   - `GET /api/reviews` & `POST /api/reviews`: Verified customer reviews API.
2. **Dedicated Standalone Node.js Express Server (`server.js`):**
   - Runs independently on port 5000 with CORS and JSON middleware.
   - Run via `npm run server`.

### 3. Comprehensive SEO & Structured Data
- **Dynamic Server-Side Metadata:** Automated title, description, canonical URLs, and OpenGraph/Twitter Cards generated per product.
- **Schema.org JSON-LD:**
  - `Product` Schema with Price, SKU, Availability, and AggregateRating.
  - `Organization` Schema for Indo Herbals (Nagpur address, founding date 2009, founder Mrs. Shachi Mallick).
  - `WebSite` Schema with Sitelinks Searchbox (`potentialAction`).
  - `BreadcrumbList` Schema for hierarchical Google search indexing.
- **Dynamic XML Sitemap:** Automatically rendered at `/sitemap.xml`.
- **Dynamic Robots.txt:** Configured at `/robots.txt`.

---

## 📁 Project Structure

```
d:\GreenGold\
├── app/
│   ├── layout.tsx                # Root layout with SEO JSON-LD & Context Providers
│   ├── page.tsx                  # Homepage (Hero, Best Sellers, Brand Story, Testimonials)
│   ├── products/
│   │   ├── page.tsx              # Products catalog with sidebar filters
│   │   └── [slug]/
│   │       ├── page.tsx          # Dynamic Server Component with generateMetadata
│   │       └── ProductDetailClient.tsx # Client gallery, variant selector & reviews
│   ├── cart/
│   │   └── page.tsx              # Full Cart view & coupon applicator
│   ├── checkout/
│   │   ├── page.tsx              # Multi-step checkout with address & payment choice
│   │   └── success/
│   │       └── page.tsx          # Order confirmation, invoice & live tracking
│   ├── wishlist/
│   │   └── page.tsx              # Saved favorite formulations
│   ├── about/
│   │   └── page.tsx              # Story of Indo Herbals & Ram Nagar Nagpur heritage
│   ├── contact/
│   │   └── page.tsx              # Store location, address, phone & enquiry form
│   ├── admin/
│   │   └── page.tsx              # Admin dashboard with sales metrics & order management
│   ├── sitemap.ts                # Dynamic sitemap.xml generator
│   ├── robots.ts                 # Dynamic robots.txt generator
│   └── api/                      # Next.js Node.js REST API routes
│       ├── products/route.ts
│       ├── products/[id]/route.ts
│       ├── categories/route.ts
│       ├── orders/route.ts
│       ├── coupons/route.ts
│       └── reviews/route.ts
├── components/
│   ├── AnnouncementBar.tsx       # Top notification bar
│   ├── Navbar.tsx                # Header with live search & cart/wishlist badges
│   ├── Footer.tsx                # Detailed SEO footer with store details
│   ├── ProductCard.tsx           # Reusable product card with quick actions
│   ├── CartDrawer.tsx            # Slide-out shopping cart drawer
│   ├── TrustBadges.tsx           # Nagpur purity & Ayurvedic trust indicators
│   └── NewsletterForm.tsx        # Client newsletter form
├── context/
│   ├── CartContext.tsx           # Cart state, discounts & free shipping meter
│   └── WishlistContext.tsx       # Wishlist state & persistence
├── lib/
│   ├── types.ts                  # TypeScript models (Product, Order, Category, Review)
│   ├── seo.ts                    # Structured Data Schema generators (JSON-LD)
│   └── data/
│       └── products.ts           # 14 authentic Indo Herbals formulations
├── server.js                     # Standalone Node.js Express backend server
├── tailwind.config.js            # Custom Ayurvedic color palette & typography
├── tsconfig.json                 # TypeScript compiler configuration
└── package.json
```

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Next.js Fullstack Server (Dev)
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the storefront.

### 3. Build & Run for Production
```bash
npm run build
npm start
```
*Builds 33 pre-rendered SSG pages with zero errors.*

### 4. Run Standalone Node.js Express API Server
```bash
npm run server
```
Runs the dedicated REST API server on [http://localhost:5000](http://localhost:5000).

