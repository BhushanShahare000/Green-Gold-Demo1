# Green Gold Organics — Project context for Codex and Antigravity

## Start here

A basic Next.js e-commerce site already exists. Extend it in place. Green Gold Organics wants customers in India to buy directly from its processing unit and verify the batch printed on their pack. Staff need to manage the store, lab reports and fulfilment without developer help.

This document describes the target product. The repository shows what works today. Reading this file does not authorize implementing the entire roadmap. If asked only to understand the project, summarize the current implementation and gaps without changing files.

### Before editing

1. Read applicable `AGENTS.md` files and `README.md`. Check `package.json`, the lockfile, existing routes, shared components, Prisma schema, migrations and workers relevant to the request. Check for local changes and preserve them.
2. Trace the requested feature from the screen through its server action or API to storage and any background jobs. Distinguish working features, static demo data, partially connected screens and missing functionality.
3. Reuse the existing UI, responsive layouts, components, route names and conventions. Paths here are references. Avoid creating parallel implementations, scaffolding a new app, changing the design or migrating frameworks just to match this document.
4. Implement the requested change and its necessary dependencies only. If an unresolved business rule affects the result, identify the decision needed and continue independent work. Never invent client prices, fees, certifications, reviews, laboratory results or policy terms.

### Quick technical reference

- One application serves the customer storefront, admin panel and API. The documented stack is Next.js 16 App Router, TypeScript, Tailwind CSS 4, PostgreSQL, Prisma 7, Redis, BullMQ and Zod. Confirm installed versions before editing.
- PostgreSQL owns durable business records. Redis supports queues and temporary data. Run BullMQ workers separately from the web server. Keep provider-specific code behind service modules.
- Preserve mobile-first styling. For new screens, follow existing typography, spacing, controls and interaction patterns. Include loading, empty, error and success states where relevant.
- For a fresh local setup, the README specifies Node.js 20.9+, Docker, `npm install`, a local `.env` based on `.env.example`, and `npm run db:up`. Preserve existing environment files. Review migrations before applying them to a development database. Never reset shared data.
- Start the app with `npm run dev` and the worker in a second terminal with `npm run worker`. The documented health endpoint is `/api/health`.

## 1. Project overview

Green Gold Organics processes and sells sandalwood products (powder, chips, logs, face packs, gift boxes), A2 desi ghee and herbal powders. Today it sells only locally. This project builds its own ecommerce website so it can sell directly to customers across India.

The core business problem is **trust**: sandalwood and herbal powders are widely adulterated, so buyers doubt online sellers. The client controls processing in its own unit, so the site must prove purity: lab reports per batch, process videos, genuine reviews.

**Primary goals**

1. Let customers browse, buy and pay online, with cash on delivery.
2. Prove product authenticity (batch numbers linked to lab reports).
3. Automate fulfilment (Shiprocket) and customer updates (WhatsApp).
4. Track ad conversions accurately (GA4, Meta Pixel with Conversions API, Google Merchant Center).
5. Give the client an admin panel to run the store without developer help.

**Market:** India only for now. Currency INR, timezone Asia/Kolkata (IST), English UI.

## 2. Users and roles

| Role | Description |
| --- | --- |
| Guest | Browses, searches, adds to cart. Must verify mobile number by OTP at checkout. |
| Customer | Logged in with mobile number and OTP. Places orders, tracks them, manages addresses, writes reviews. |
| Admin | Client staff. Full access to the admin panel. |
| Bulk enquirer | Business buyer (temples, salons, ayurvedic brands) submitting a wholesale enquiry form. No account needed. |

Login is **passwordless by mobile OTP** (sent on WhatsApp, SMS as fallback). Email is optional for customers.

## 3. Scope

### In scope (contracted deliverables)

1. Website design (mobile first)
2. Online store: product pages, cart, checkout, coupons, combos, search
3. Backend and admin panel: products, stock, orders, customers, sales dashboard
4. Payments: Razorpay (UPI, cards, netbanking) plus COD with OTP verification
5. Shipping: Shiprocket integration (labels, tracking, courier selection)
6. Reviews: ratings with photo uploads, review request after delivery
7. WhatsApp automation: order confirmation, shipping updates, abandoned cart reminders
8. Ads tracking: GA4, Meta Pixel with Conversions API, Google Merchant Center feed
9. Technical SEO: metadata, structured data, sitemap, speed

### Out of scope

Digital marketing, running ads, content writing, blogs CMS, marketplace (Amazon/Flipkart) integration, international shipping, multi language, mobile apps, subscriptions, affiliate system.

## 4. Tech stack and architecture

- **Single Next.js app** (App Router, TypeScript): storefront, admin panel and API in one codebase.
  - Storefront routes: `src/app/(store)/...`
  - Admin routes: `src/app/admin/...` (protected, admin role only)
  - API routes and webhooks: `src/app/api/...`
- **PostgreSQL** with **Prisma 7** (`prisma-client` generator, output `src/generated/prisma`, driver adapter `@prisma/adapter-pg`). Client in `src/lib/db.ts`.
- **Redis + BullMQ** for background jobs. Queues in `src/lib/queue.ts`, worker process in `src/workers/index.ts` (`npm run worker`). Never send WhatsApp messages, call Shiprocket or send Conversions API events inside a web request: enqueue a job.
- **Zod** for validating env vars (`src/lib/env.ts`), form input, API payloads and webhooks.
- **Docker Compose** for local Postgres and Redis.
- Next.js 16 has breaking changes from older versions: read `AGENTS.md` and the docs in `node_modules/next/dist/docs/` before using framework APIs.

### Coding conventions

- Store money as **integer paise** (`Int`), never floats. Format to rupees only in the UI.
- Store timestamps in UTC; display in IST.
- Prefer Server Components and Server Actions; use Client Components only for interactivity.
- Validate every external input with Zod on the server, even if validated on the client.
- Verify webhook signatures (Razorpay, Shiprocket) before trusting payloads. Make webhook handlers idempotent.
- All admin routes and admin server actions must check the admin role on the server.
- Keep integrations behind small service modules in `src/server/integrations/<provider>.ts` so providers can be swapped.
- Run lint, type checking and formatting checks as described in section 13. Keep formatting changes limited to touched files.

## 5. Storefront pages

| Page | Route (suggested) | Key requirements |
| --- | --- | --- |
| Home | `/` | Offer banner, trust strip, featured products with collection tabs, shop by category/need, process steps, reviews, FAQ |
| Shop / category / search | `/shop`, `/shop/[category]`, `/search?q=` | Product grid, category chips, filters (price, pack size, use, in stock), sort (best selling, price, newest), pagination or load more |
| Product details | `/products/[slug]` | Gallery (images and a video), variant (pack size) selector with price, stock state, add to cart, buy now, pincode delivery check, description, ingredients, how to use, storage, lab report for current batch, reviews summary and list, related products, "frequently bought together" combo |
| Cart | `/cart` | Line items, quantity, remove, coupon, free shipping progress, upsell products, totals |
| Checkout | `/checkout` | Mobile OTP verification, address, payment method (Razorpay or COD), order summary |
| Order confirmed | `/orders/[id]/confirmed` | Order number, status steps, delivery address, payment summary |
| Login | `/login` | Mobile number and OTP |
| Account | `/account`, `/account/orders/[id]`, `/account/addresses`, `/account/reviews` | Orders list, order tracking timeline, invoice download, buy again, addresses, reviews |
| Lab report lookup | `/lab-reports` | Enter batch number, show product, test results and downloadable PDF |
| Bulk enquiry / contact | `/bulk-orders`, `/contact` | Enquiry form (name, business, mobile, city, product, quantity, message), contact details, WhatsApp link |
| Policies | `/policies/shipping`, `/returns`, `/privacy`, `/terms` | Static pages editable by admin (simple content) |

## 6. Functional requirements

### 6.1 Catalogue

- Product has: name, slug, category, short description, long description, ingredients, how to use, storage, images (ordered), optional video URL, badges (Best Seller, New Launch, Trending), SEO title and description, active flag.
- Product has one or more **variants** (pack size e.g. 50 g, 100 g, 250 g, 500 ml): SKU, price, MRP (compare at price), weight in grams and dimensions (for shipping), stock quantity, active flag.
- Categories: Sandalwood, Ghee and Foods, Herbal Powders, Gift Boxes (admin managed). Optional "use" tags (skin care, puja, cooking, gifting) for filtering.
- Combos / bundles: a product made of other variants with its own price.
- Search: by product name, category and tags (Postgres full text search is enough).

### 6.2 Batches and lab reports (key trust feature)

- A **batch** belongs to a product variant: batch number (printed on pack), packed date, expiry date, lab name, test date, test results (list of parameter and result), report PDF.
- Product page shows the lab report of the current active batch.
- Public `/lab-reports` lookup by batch number. Unknown batch shows a friendly "not found, contact us" message.
- Orders record which batch was shipped where possible (optional in phase 1).

### 6.3 Cart

- Guest cart stored by cookie id, merged into customer cart on login.
- Validate stock and current price at checkout, not only when adding.
- Free shipping threshold and free gift threshold configurable by admin.
- Abandoned cart: if a verified mobile number has a cart with items and no order after a configurable delay (default 1 hour), enqueue a WhatsApp reminder (respect opt-in).

### 6.4 Coupons

- Types: percentage or fixed amount; optional minimum order value, max discount, start and end dates, usage limit total and per customer, active flag.
- One coupon per order.

### 6.5 Checkout and orders

- Steps: verify mobile by OTP, address (name, phone, line 1, line 2, landmark, city, state, pincode), choose payment, place order.
- Pincode serviceability and COD availability checked via Shiprocket.
- Order number format: `GGO` plus sequential number (e.g. GGO10001).
- Order stores price snapshot of each line (name, variant, unit price, quantity), subtotal, discount, shipping fee, COD fee, total, all in paise.
- **Order statuses:** `PENDING_PAYMENT`, `CONFIRMED`, `PACKED`, `SHIPPED`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`, `RETURN_REQUESTED`, `RETURNED`, `REFUNDED`. Every change is written to an order status history table with timestamp and source (admin, webhook, system).
- Stock is reserved when an order is confirmed and released if payment fails or the order is cancelled.

### 6.6 Payments

- **Razorpay:** create Razorpay order on server, open checkout on client, verify payment signature on server, and also handle Razorpay webhooks (`payment.captured`, `payment.failed`, `refund.processed`) as the source of truth.
- **COD:** customer must have a verified mobile (OTP). Optional COD fee and maximum COD order value configurable by admin.
- Refunds initiated from admin for prepaid orders via Razorpay API.
- Never store card data. Store Razorpay order id, payment id, status, method.

### 6.7 Shipping (Shiprocket)

- On order confirmation (or admin action "ship"), create a Shiprocket order and assign courier (recommended courier by default, admin can override).
- Generate label and AWB; store AWB, courier name, tracking URL.
- Receive Shiprocket tracking webhooks and update order status.
- Pincode serviceability API for product page and checkout.

### 6.8 WhatsApp notifications

- Provider to be finalised (Interakt, AiSensy, Wati or Meta Cloud API): keep behind one service module.
- Templates (must be approved by Meta): OTP, order confirmed, order shipped (with tracking link), out for delivery, delivered plus review request, abandoned cart, COD confirmation.
- All sends go through the BullMQ `notifications` queue with retries. Log every message (template, recipient, status, provider message id).
- Respect customer opt-in for marketing messages (abandoned cart, offers). Transactional messages always allowed.

### 6.9 Reviews

- Only customers with a delivered order for that product can review (verified buyer badge).
- Rating 1 to 5, title, text, up to 3 photos.
- Admin moderation: pending, approved, rejected. Only approved reviews show publicly.
- Product rating average and count are stored on the product and updated on approval.
- After delivery, enqueue a WhatsApp review request (configurable delay, default 3 days).

### 6.10 Customer account

- Profile: name, mobile (verified, unique), email (optional), marketing opt-in.
- Saved addresses with one default.
- Orders list and detail with tracking timeline, invoice PDF download, buy again.

### 6.11 Bulk enquiries

- Form submission saved to database, admin notified (email or WhatsApp).
- Admin can mark status: new, contacted, quoted, won, lost, and add notes.

### 6.12 Admin panel (`/admin`)

| Module | Capabilities |
| --- | --- |
| Dashboard | Today / 7 days / 30 days: revenue, orders, average order value, COD vs prepaid split, top products, low stock alerts, pending orders |
| Products | CRUD products, variants, images, categories, badges, combos, SEO fields |
| Inventory and batches | Stock per variant, stock adjustments with reason, batches and lab reports (upload PDF) |
| Orders | List with filters (status, date, payment method), order detail, change status, ship via Shiprocket, print label and invoice, cancel, refund, notes |
| Customers | List, detail with orders and addresses |
| Reviews | Moderate, reply (optional) |
| Coupons | CRUD coupons |
| Enquiries | Bulk enquiries list and status |
| Settings | Store details, free shipping and gift thresholds, COD fee and limits, abandoned cart delay, policy pages content |
| Admin users | Add or disable admin users (admin login by email and password or email OTP, separate from customer OTP login) |

### 6.13 Ads tracking

- **GA4:** ecommerce events `view_item`, `add_to_cart`, `begin_checkout`, `add_payment_info`, `purchase` with item data.
- **Meta Pixel** (browser) and **Conversions API** (server, via queue): events `ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase`. Use the same `event_id` in Pixel and CAPI for deduplication. Send hashed (SHA256) email and phone, client IP, user agent, and `_fbp` / `_fbc` cookies.
- **Google Merchant Center:** product feed at `/feeds/google.xml` (id, title, description, link, image, price, sale price, availability, brand, GTIN if available, condition).
- Load tracking scripts only after cookie consent where required; respect consent choices.

### 6.14 Technical SEO

- Per page metadata (title, description, canonical, Open Graph).
- Structured data: `Product` with `Offer` and `AggregateRating`, `BreadcrumbList`, `Organization`, `FAQPage`.
- `sitemap.xml` and `robots.txt` generated by the app; admin routes `noindex`.
- Clean slugs, image alt text from product data, optimised images (Next Image).

## 7. Data model (outline)

Target entities for `prisma/schema.prisma`. Map these concepts to existing models before adding tables or migrations.

- `User` (customer): id, name, mobile (unique), email, marketingOptIn, createdAt
- `AdminUser`: id, name, email (unique), passwordHash or OTP login, role, active
- `Address`: userId, name, phone, line1, line2, landmark, city, state, pincode, isDefault
- `Category`: name, slug, sortOrder
- `Product`: name, slug, categoryId, descriptions, ingredients, howToUse, storage, videoUrl, badges, seoTitle, seoDescription, ratingAvg, ratingCount, isActive
- `ProductImage`: productId, url, alt, sortOrder
- `ProductVariant`: productId, sku, label, pricePaise, mrpPaise, weightGrams, lengthCm, widthCm, heightCm, stock, isActive
- `Tag` and `ProductTag` (use tags for filters)
- `Bundle` and `BundleItem` (combos)
- `Batch`: variantId, batchNumber (unique), packedOn, expiresOn, labName, testedOn, reportUrl
- `LabResult`: batchId, parameter, result, unit, sortOrder
- `StockAdjustment`: variantId, change, reason, adminUserId, createdAt
- `Cart` and `CartItem`: cart by userId or guest token
- `Coupon` and `CouponRedemption`
- `Order`: orderNumber, userId, address snapshot, status, paymentMethod, paymentStatus, subtotal, discount, shippingFee, codFee, total (paise), couponId, notes
- `OrderItem`: orderId, variantId, name and label snapshot, unitPricePaise, quantity, batchId (optional)
- `OrderStatusHistory`: orderId, fromStatus, toStatus, source, note, createdAt
- `Payment`: orderId, provider, providerOrderId, providerPaymentId, status, method, amount, raw payload
- `Refund`: paymentId, amount, status, providerRefundId
- `Shipment`: orderId, shiprocketOrderId, awb, courier, trackingUrl, labelUrl, status
- `Review` and `ReviewImage`: productId, userId, orderItemId, rating, title, body, status
- `OtpCode`: mobile, codeHash, purpose, expiresAt, attempts
- `NotificationLog`: channel, template, recipient, status, providerMessageId, payload
- `BulkEnquiry`: name, business, mobile, city, product, quantity, message, status, notes
- `Setting`: key, value (JSON)

## 8. Integrations and webhooks

| Integration | Direction | Notes |
| --- | --- | --- |
| Razorpay | API + webhook `/api/webhooks/razorpay` | Verify `X-Razorpay-Signature` |
| Shiprocket | API + webhook `/api/webhooks/shiprocket` | Token auth; cache auth token in Redis |
| WhatsApp provider | API (+ delivery status webhook optional) | Behind one service module |
| SMS (OTP fallback) | API | Provider to be decided |
| Meta Conversions API | API (from worker) | Dedup with Pixel via `event_id` |
| GA4 | Browser | gtag |
| Google Merchant Center | Feed URL | XML feed |
| File storage | API | For product images, review photos, lab report PDFs: S3 compatible storage (e.g. Cloudflare R2 or AWS S3), to be decided |

## 9. Environment variables

The README assumes `DATABASE_URL` and `REDIS_URL`. Verify the local configuration without printing secret values. To add as features are built (and add to `src/lib/env.ts` and `.env.example`):

`APP_URL`, `AUTH_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD`, `WHATSAPP_API_KEY`, `WHATSAPP_PROVIDER`, `SMS_API_KEY`, `META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN`, `GA4_MEASUREMENT_ID`, `STORAGE_BUCKET`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY`, `STORAGE_ENDPOINT`.

Never commit real secrets.

## 10. Non functional requirements

- **Performance:** mobile first; Lighthouse performance 90+ on product and home pages; Largest Contentful Paint under 2.5 s on 4G.
- **Security:** OTP rate limiting (per mobile and per IP), OTP expiry 5 minutes and max 5 attempts, CSRF safe server actions, admin role checks on server, signed webhooks, input validation, no secrets in client bundles.
- **Privacy:** comply with India's DPDP Act: privacy policy, consent for marketing messages and tracking, customers can request account deletion.
- **Accessibility:** WCAG 2.1 AA basics (labels, contrast, keyboard navigation, alt text).
- **Reliability:** background jobs retry with backoff; webhooks idempotent; daily database backups in production.
- **Browser support:** latest Chrome, Safari (iOS), Edge, Firefox; Android Chrome is the main target.

## 11. Original delivery plan (reference only)

| Weeks | Milestone |
| --- | --- |
| 1 to 2 | Discovery, content collection, design |
| 3 to 6 | Store, admin panel, payments, shipping, WhatsApp |
| 7 | Testing, tracking, SEO |
| 8 | Launch |

Suggested build order: database schema, auth (customer OTP and admin), catalogue and admin products, cart and checkout, Razorpay and COD, orders and admin orders, Shiprocket, WhatsApp jobs, reviews, lab reports, tracking and feeds, SEO, polish.

## 12. Open questions (confirm with client)

- Final product list, variants, prices and weights
- WhatsApp provider and SMS provider
- Free shipping threshold, COD fee and COD limit
- Return and refund policy details
- Hosting choice (e.g. Vercel plus managed Postgres and Redis, or a VPS)
- File storage provider
- GST invoice requirements (client's GSTIN, HSN codes per product)


## 13. Implementation checks

Use the checks relevant to the requested change. These examples explain how the requirements above should behave together.

| Area | Expected behaviour |
| --- | --- |
| Product page | Changing pack size updates price, stock and the active batch report together. If the selected variant has no published report, show an unavailable state. Never show another variant's report. |
| Public batch search | A known number returns the matching batch even if a newer batch is active. Unknown numbers offer a contact option. Public responses exclude customer and order data. |
| Cart and checkout | Merging a guest cart does not duplicate quantities on retry. Recalculate prices, discounts, fees and stock on the server. Handle concurrent purchases of the last unit atomically. |
| Payments | A client callback alone cannot mark an order paid. Verify provider identifiers, amount and currency. Replaying a captured-payment webhook cannot reserve stock twice or create a second shipment. |
| Fulfilment | Keep Shiprocket calls in workers. For pincode checks, use a valid cached result or queue a lookup and show a pending state. Do not assume COD is available during a timeout. |
| Notifications | Recheck consent and eligibility when a delayed job runs. Skip an abandoned-cart reminder if the customer has already purchased or emptied the cart. |
| Access control | A customer cannot access another customer's invoice, address or order by changing an ID. A non-admin cannot invoke an admin action directly. |

Use test fixtures or provider sandboxes for development. Keep live payments, shipments and customer messages out of tests. Avoid logging OTPs, secrets and unnecessary personal data.

Before handing off code, run relevant tests and the available npm scripts for `lint`, `typecheck` and `format:check`. Run `npm run build` for changes affecting production builds when configured. Report changed files, checks performed, any skipped checks and required setup or migrations. Distinguish mocked integrations from verified provider behaviour.

## 14. Scope boundaries for future work

The current brief gives active admins full operational access. Granular staff permissions, mandatory batch allocation, FEFO stock rotation, QR verification and wishlists are possible extensions. Leave them out unless requested. Preserve any existing implementation of these features.
