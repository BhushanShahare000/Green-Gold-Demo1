# Green Gold Organics — project guide for coding agents

## Project progress — 29 December 2026

**Project context.** Green Gold Organics is building an India-only online store for sandalwood, A2 desi ghee, herbal powders and gifts. Customers need evidence of authenticity for the exact pack they buy. Staff need to operate the store independently. See [context.md](context.md) for the full brief.

**Final product.** A mobile-first store where customers browse live stock, verify batch reports, sign in by OTP, pay through Razorpay or verified COD, and track orders, invoices and returns. Staff manage catalogue, inventory, lab PDFs, customers, fulfilment, refunds and reports from the private admin panel. Shiprocket, consent-aware WhatsApp updates and conversion tracking support daily operations. Release requires the checks in section 10 and client acceptance.

| Status | Current scope |
| --- | --- |
| Completed in the current app | Branded homepage and shared layout, catalogue browsing and filters, local cart and wishlist, admin login and ten individually routed server-rendered management sections, category management, Heritage and blog publishing with editable metadata, blog navigation and sitemap entries |
| Partially implemented | Stock is product-level. Coupon management is implemented. Redemption tracking is pending. Checkout, orders, reviews, enquiries and admin tools need the integration and validation work in section 6 |
| Pending | PostgreSQL and Prisma migration, Redis and workers, variant inventory, batch verification, customer OTP and accounts, verified payments, shipping, notifications, policies, analytics and production testing |
| Next priority | Phase 1, stabilization. Prevent false order confirmations, verify payments and totals, handle storage failures and protect order access before accepting real purchases |

### Required progress tracking for every change

- Update this AGENTS.md in the same change set as every project change, including code, UI, configuration, schema, tests, assets and documentation-only edits. Record small fixes too. A read-only review requires no file edit.
- Refresh the summary date and any affected status, blocker, decision or roadmap entry. Add a dated row to the log below with affected files or modules, the change, verification performed or skipped, and remaining work. Group related edits in one entry and preserve earlier entries.
- Mark only the verified scope complete. Keep simulated, partial and untested behaviour explicit. Never record credentials, tokens, hashes or customer details. Before handoff, compare the log with the changed files. One entry covers the accompanying AGENTS.md update.

### Progress log

| Date (IST) | Files or area | Change | Verification | Remaining work |
| --- | --- | --- | --- | --- |
| 2026-12-29 | tsconfig.json and AGENTS.md | Removed unsupported `"ignoreDeprecations": "6.0"` compiler option causing `next build` TS5103 failure | TypeScript check passed | None |
| 2026-12-29 | app/admin/SignIn.tsx and AGENTS.md | Pre-filled the default admin email in the sign-in form while keeping password entry and browser autofill secure | TypeScript check passed | None for sign-in pre-fill |
| 2026-12-28 | AGENTS.md | Consolidated the project brief, current status, final product, 12-phase plan and ongoing tracking rule | Compared with context.md, README.md and the project structure. Documentation only | Begin phase 1 when requested |
| 2026-12-28 | app/blog/, Navbar, Footer, sitemap and PROJECT-STATUS.md | Added the public journal, three guides and the project assessment | TypeScript, HTTP 200 for all blog pages, unknown slug 404 and sitemap checks passed | Review copy and test responsive layouts |
| 2026-12-28 | HeritageEditor, admin routes and workspace, protected Heritage API, lib/heritage, heritageStore, db, content helpers, app/about, sitemap, AGENTS.md and PROJECT-STATUS.md | Added editable Heritage copy, gallery and alt text, SEO preview, server-rendered metadata, canonical URL, social cards, AboutPage and breadcrumb structured data. Existing stores use original content by default. | Isolated production build passed. Chrome verified admin access, invalid writes, publish and reload, storefront metadata, alt text, structured data, sitemap timestamp and 360px layouts. | Review existing sourcing and certification claims before launch. Publishing is immediate. |
| 2026-12-28 | Navbar, Footer, blog index and article, admin routes, workspace, section and Blog, contentStore and AGENTS.md | Renamed the journal to The Apothecary in navigation, metadata and editorial tools. Kept /blog and /admin/blog URLs and existing articles. | TypeScript passed. Verified the rendered title, heading, navigation and article page on localhost. | No migration required. |
| 2026-12-28 | Admin Coupons and CouponEditor, admin and public coupon APIs, order routes, server.js, couponRules, couponStore, contentApi, db, cart context and useCoupon, CouponForm, cart, drawer, checkout, layout, homepage, announcements, newsletter, bundle, PROJECT-STATUS.md and AGENTS.md | Added protected CRUD, search, filters, active switches, fixed and percentage offers, minimums and caps. Both carts validate saved codes. Orders recheck prices and eligibility. Failed requests preserve carts. Only the active CHANDAN10 promotion is advertised. | Isolated production build and Chrome passed for access control, CRUD, switches, duplicate codes, caps, cart restoration, checkout and stale discounts. Checked thresholds and server.js syntax. | Local JSON storage. Usage tracking, expiry, payment verification and retry protection remain open. |
| 2026-12-28 | Admin Categories, Blog, ArticleEditor, product dialog, routes and shared image field, catalogue and blog APIs, lib/db.ts, content helpers, storefront, navigation, product and journal pages, SEO, sitemap, PROJECT-STATUS.md and AGENTS.md | Added category CRUD, category-specific product creation, live catalogue reads, article drafts, publishing and editable SEO. Preserved legacy collections and posts and made JSON replacement atomic. | TypeScript and isolated production build passed. Chrome verified category assignment, renames, counts, delete guards, published and hidden articles, metadata, search, sitemap, 320px forms and unauthorized writes. | Persist JSON and uploads on durable storage. Slug edits require updating shared links. Legacy Express has a separate catalogue API. |
| 2026-12-28 | app/admin components, route loaders, helpers and AGENTS.md | Split sign-in, navigation, reports, filters, lists, editors and dialogs. Render initial data after the server session check. Refresh the active route after writes. | TypeScript, admin formatting, isolated Next.js production build and all seven sections with JavaScript disabled passed. Chrome checked login, filters, dialogs, mobile navigation, simulated product save and logout. | Product PUT was intercepted. Verify persistent edits with fixtures before release. |
| 2026-12-28 | app/admin/page.tsx, [section]/page.tsx, routes.ts, AdminPanel.tsx, AdminWorkspace.tsx and AGENTS.md | Added protected per-section URLs, sidebar links and return to requested section after login. | TypeScript and Chrome passed for seven sections, direct entry, reload, history, pending orders with date range, sign-in, logout and unknown path 404. | Production build deferred while dev is active. |
| 2026-12-28 | app/admin/page.tsx, app/admin/AdminWorkspace.tsx, product POST/PUT and order PATCH routes, AGENTS.md | Restyled admin login, sidebar and mobile navigation to match storefront. Added IST date ranges, order value, top products, payment split, inventory controls, order/contact filters, contact history and accessible dialogs. Validated quantities and order statuses. | TypeScript and Chrome login, logout, filters, dialogs, ranking and seven sections at 320/768/1024/1440px passed. Ten API cases used stub sessions and in-memory storage. Production build skipped while dev runs. | Test persistent edits on isolated data. Variant inventory, verified payments, customer accounts, managed coupons and fulfilment still pending. |
| 2026-12-28 | Admin login and local account | Updated the local credential and added a password visibility toggle | Stored credential verification, toggle check and TypeScript passed | Sign-in rechecked during dashboard update. Full keyboard audit pending |

## 1. Start here

This guide applies to the Green-Gold-Demo1 repository. Verify the progress summary against the current checkout before changing a module.

Green Gold Organics sells directly from its processing unit to customers in India. The planned range includes sandalwood, A2 desi ghee, herbal powders and gifts. Buyers should be able to verify the exact batch on a pack. Staff should be able to run the store, publish reports and fulfil orders without developer help. Use English, INR and Asia/Kolkata for customer-facing dates.

- Read applicable AGENTS.md files, [context.md](context.md) for product requirements and [README.md](README.md) for historical setup notes. The README still describes Indo Herbals and overstates some features. [PROJECT-STATUS.md](PROJECT-STATUS.md) records an earlier assessment. Check package.json, the lockfile, routes and actual persistence before relying on a claim.
- Run `git status --short` before edits. Preserve local changes, existing credentials, media and business records. Keep changes scoped to the user’s request. A review or plan alone authorizes no implementation.
- Trace each feature from the UI through the route, validation, storage and any worker. Identify static content, simulated results, local persistence and provider-confirmed outcomes separately.
- Extend the existing App Router project in place. Preserve routes, design and working behaviour. Avoid parallel implementations, unrelated reorganizations or framework changes. Follow the progress tracking rule above for every change.
- Never invent product details, prices, fees, certifications, lab results, testimonials or policy terms. Flag unresolved decisions and continue independent work.

## 2. Current stack and commands

The lockfile resolves Next.js 14.2.35, React 18.3.1 and Tailwind CSS 3.4.19. The app uses TypeScript, GSAP, @gsap/react, lucide-react, bcryptjs and jsonwebtoken. The current root contains `app/`, `components/`, `context/` and `lib/`. There is no Prisma schema, migrations directory, Docker Compose configuration or worker entry point here yet.

| Command | Current use |
| --- | --- |
| `npm run dev` | Runs the clean script and starts the development server |
| `npm run clean` | Removes the local .next directory |
| `npm run build` | Creates the production build |
| `npm start` | Serves the existing production build |
| `npm run server` | Starts the separate legacy Express API. Review its access controls before use |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false` | Checks types without emitting files |

**Windows build safety.** Do not run clean, build or a second dev command in the same directory while Next dev is active. Overwriting .next can cause missing webpack chunks. Coordinate stopping the server or use an isolated build directory. The current package has no lint, test, format:check, typecheck, db:up or worker scripts. Check available scripts before running commands from the target brief.

## 3. Preserve the existing design

- **Palette (harmonized with `public/images/brand/logo.png`):**
  - Canvas / Surfaces: `#fcfbf7` (linen white), `#f7f2e8` (warm cream), `#f1e9da` (sand)
  - Primary Ink / Buttons: `#16271b` (deep forest ink) with `#f5dfb0` (champagne text)
  - Gold Accents / Borders: `#c89b3c`, `#9a7220`, `#d8c7a3`, `#e6dac3`
- **Typography:** `Cormorant Garamond` (editorial serif, italic highlights) + `Plus Jakarta Sans` (clean sans) loaded via Google Fonts `<link>` tags in `app/layout.tsx` (`next/font/google` is intentionally avoided so offline builds succeed).
- **Audio:** Keep the site silent (no Web Audio / click sound effects).
- **Cart & Transitions:** `CartContext` (`context/CartContext.tsx`) uses immutable functional state updates; `CartDrawer` (`components/CartDrawer.tsx`) stays mounted for smooth slide/backdrop transitions and validates managed coupons through useCoupon. Legacy stores start with editable `CHANDAN10`, `GOLD10`, `AYUR10`, `GOLD20`, `HERBAL20`, and `FIRST50` coupons.
- **Responsiveness:** All storefront and `/admin` views must work cleanly from `320px` mobile up to desktop.

- Keep the homepage sequence and reusable sections in `app/page.tsx`. Reuse CreativeHeroShowcase, GsapReveal, TrustBadges, ChandanParallaxStory, ChandanRitualGuide, ChandanDualityMarketing, VedicMarketingVideoExperience and SacredBundleConversion. Shared motion setup lives in `lib/gsap.ts`.
- Reuse Navbar, Footer, AnnouncementBar, ProductCard, CartDrawer and the existing context providers. Preserve keyboard access, visible focus, labels, reduced motion and loading, error, empty and success states.
- Preserve the wishlist and The Apothecary at `/blog` and `/blog/[slug]`. The requested blog manager extends the original scope. Existing articles in `app/blog/posts.ts` seed legacy stores. Edit posts in `/admin/blog`. Public reads, article metadata and the sitemap must use publishedPosts() and never expose drafts.

## 4. Current admin and API boundaries

- **Public UI Isolation:** Do **not** add `/admin` links to `Navbar.tsx` or `Footer.tsx`. `StorefrontChrome.tsx` hides the storefront chrome (`AnnouncementBar`, `Navbar`, `CartDrawer`, `ChandanCursorAndSound`, `Footer`) on `/admin*`.
- **Search Blocking:** `app/robots.ts` disallows `/admin` and `/api/`, and `app/admin/layout.tsx` sets `robots: { index: false, follow: false }`.
- **Authentication (`lib/adminAuth.ts`):**
  - Uses `gg_admin_session` `httpOnly` cookie signed with `JWT_SECRET`.
  - Bootstrap and recovery settings can be supplied through the local environment (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_RESET_KEY`, `JWT_SECRET`); updated password hashes persist in `data/store.json`.
  - Auth routes: `/api/admin/login`, `/api/admin/logout`, `/api/admin/session`, `/api/admin/reset-password`.
- **Protected Admin Endpoints (require valid admin cookie, otherwise return `401`):**
  - `POST /api/products`, `PUT /api/products/[id]`, `DELETE /api/products/[id]`
  - `GET /api/orders`, `GET /api/orders/[id]`, `PATCH /api/orders/[id]`
  - `GET /api/contact`, `DELETE /api/reviews`
  - `POST /api/upload` (saves JPG/PNG/WEBP up to 5 MB to `public/images/products/uploads/`)
- Category and article writes require a current admin session. Use POST, PUT and DELETE on `/api/categories` and `/api/admin/blog`. Keep category slugs unique, propagate renames to products and require reassignment before deleting occupied categories. New products can be started from a category or assigned in the product editor.
- **Public Customer Endpoints:** `GET /api/products`, `GET /api/products/[id]`, `POST /api/orders`, `POST /api/contact`, `GET /api/reviews`, `POST /api/reviews`, `GET /api/categories`, `GET /api/coupons`, `POST /api/coupons`, `GET /api/health`.

Use `/admin` for sign-in. A valid session defaults to `/admin/dashboard`. Edit the live /about page at /admin/heritage. Authenticated PUT /api/admin/heritage saves the complete page and updates the sitemap timestamp. The other content routes are `/admin/categories` and `/admin/blog`. The other protected routes are `/admin/orders`, `/admin/products`, `/admin/inventory`, `/admin/customers`, `/admin/community` and `/admin/coupons`. Keep the allowlist in `app/admin/routes.ts` synchronized with sidebar links. The dynamic section page checks the session on the server and returns 404 for unknown sections. Only accept known section names for post-login navigation. Preserve the password visibility toggle, hidden navigation and standalone layout. Verify authorization on every protected server operation. Robots settings only control indexing. The separate Express implementation has different checks.

## 5. SEO and performance

- Canonical domain is `https://greengoldorganics.in` (`lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/products/[slug]/page.tsx`).
- `next.config.js` enables `AVIF`/`WebP` image optimization, `compress: true`, `poweredByHeader: false`, and immutable caching for `/images/*`. Prefer `next/image` with explicit `sizes` for product and category grids.

## 6. Implementation map and gaps

| Area | Existing behaviour | Remaining work |
| --- | --- | --- |
| Home | Animated hero, promotions, categories, featured products, testimonials and newsletter UI | Use live content, approved reviews and verified claims. Add collection tabs, FAQs, consent-aware subscription storage and a link to batch lookup once available |
| Catalogue | Admin categories, counts, assignments, homepage, navigation, search, listing, product detail and sitemap use saved data | Add usage and size filters, pagination, managed bundles and per-variant inventory |
| Product detail | `app/products/[slug]/` contains a gallery, descriptions, ingredients, instructions, size selection, cart actions and related items | Bind SKU, price, stock and report to the selected size. Add video, storage guidance, delivery checks and related combinations |
| Cart and coupons | Browser persistence, quantity controls, shipping progress, local wishlist and server-validated coupons with minimum spend and discount caps | Guest cookie, persisted carts, retry-safe merge, variant pricing, configurable thresholds, coupon limits and redemption history |
| Customers | Checkout collects address details. Admin can search contacts grouped by delivery phone and view their order history | Mobile OTP, sessions, saved addresses, profile, history, tracking, invoices, buy again, reviews, consent and deletion requests |
| Checkout and orders | Address and payment screens, JSON order creation, success page and basic status updates | Verified confirmation, sequential GGO numbers, immutable price snapshots, stock reservation, history, cancellation, returns and refunds |
| Payments and logistics | COD, UPI and card choices are visible | Razorpay, verified COD, Shiprocket, tracking webhooks and notification workers are missing |
| Authenticity | Trust messaging and a journal guide | Variant-specific batches, lab results, PDF publication and public historical lookup are missing |
| Reviews | Submission, retrieval and deletion APIs. Detail pages start with sample data | Delivered-order eligibility, approval, up to three photos, aggregate ratings and review requests |
| Contact | Contact form, enquiry storage and admin list | Reliable submission feedback, bulk form, business details, quantities, alerts, stages and notes |
| Administration | Login, date-filtered overview, product editing and uploads, product stock counts, order search and status, contacts, community tools and coupon CRUD and activation through /api/admin/coupons | Verified revenue, variant stock history, lab reports, customer accounts, refunds, shipping, redemption reporting, settings, staff and policies |
| Content and acquisition | Editable Heritage with page-specific SEO, contact, blog, metadata, structured data helpers, robots and sitemap | Approved policies, live structured data, consent, GA4, Meta Pixel and Conversions API, Merchant Center feed |

### Admin reporting conventions

Keep components focused and explain each logical step with concise comments. Keep JSX compact and avoid redundant abstractions. Prefer server components for initial reads, authorization and reports. Use client components for interactive controls.

SignIn.tsx handles sign-in and recovery. The protected [section]/page.tsx checks the session before reading the store. Pass only the necessary section data across the client boundary. Never serialize the complete store. Overview.tsx renders on the server. Coupons, Orders, Catalogue (including Inventory), Customers and Community render initial HTML and hydrate interactive filters. AdminPanel.tsx coordinates protected API writes, refresh and dialogs. AdminWorkspace.tsx handles navigation and the section header. Keep these views private. Date ranges use IST on Overview and Orders. Order value and averages exclude cancelled orders. Payment charts show chosen methods only. Reconcile old product IDs using the embedded order item product when present. Contacts are inferred from delivery phone numbers. Low stock currently means 1–10 available units. Zero quantity disables availability. Inventory uses product-level counts with no automatic reservation or stock ledger yet.

## 7. Launch blockers and immediate fixes

Keep transactions in demo use until the following behaviours are corrected and tested.

1. Checkout preserves carts on failure. Add idempotent retries. `app/checkout/success/page.tsx` must load an authorized saved order instead of relying on URL parameters.
2. `app/api/orders/route.ts` recalculates product prices, discounts and shipping but marks non-COD orders paid immediately. Verify variants and reserve stock atomically. Require verified payment evidence before marking paid.
3. JSON writes now propagate failures and use a temporary file. Test backup recovery and migrate to transactional storage before scaling to multiple writers.
4. `server.js` exposes order data without equivalent admin checks. Identify consumers before retiring it or bringing its protections into line. Remove development secret fallbacks from production configuration.
5. Maintain the shared Next.js catalogue. Verify search, filters, product detail and sitemap on each catalogue change. Review fixed promotional links when retiring original products.
6. `app/api/reviews/route.ts` assigns verified status without purchase checks. Remove simulated submissions and replace sample homepage testimonials. Correct failure handling in `app/contact/page.tsx` and persistence in `components/NewsletterForm.tsx`. Review legacy Indo Herbals identifiers before changing any persisted keys.

## 8. Storage and target architecture

**Today.** `lib/types.ts` defines the application types. `lib/db.ts` reads and writes `data/store.json`, seeded from `lib/data/products.ts`. The store contains products, categories, posts, orders, reviews, enquiries and a single admin account. Existing JSON receives missing categories and articles on read and persists them on the next write. Keep intentionally empty lists empty. Sizes are labels with product-level SKU, price and stock. Cart and wishlist state use localStorage. JSON and local uploads require persistent disk and are unsuitable for ephemeral deployments.

**Planned.** Keep one Next.js application for the storefront, admin and API. The target is Next.js 16, compatible React, Tailwind 4, PostgreSQL, Prisma 7 with the pg adapter, Zod, Redis, BullMQ and durable object storage. Schedule upgrades separately and verify compatibility. Prefer Server Components for data reads and Client Components for interactions.

- Use Docker Compose for local PostgreSQL and Redis when introduced. Keep durable records in PostgreSQL. Use Redis for temporary state and queues. Run workers separately from the web process.
- Extend the existing database boundary. Suggested future locations include `prisma/schema.prisma`, `prisma/migrations/`, `lib/env.ts`, `lib/redis.ts`, `lib/queue.ts`, `server/services/`, `server/integrations/` and `workers/`. Align paths with the repository when implementing.
- Back up JSON and uploads before migration. Rehearse imports on a copy, distinguish demo records from business records and verify IDs, relationships, totals, stock, media and admin sign-in. Preserve password hashes and provide a rollback path. Never reset shared data.
- Store monetary amounts as integer paise and timestamps in UTC. Verify legacy rupee conversion exactly once. Preserve order line snapshots and status history.
- Validate environment variables, external payloads and webhooks. Keep credentials server-side. Document variable names in an example file as providers are added. See context.md sections 8 and 9. Never commit or log secrets, OTPs, customer details or payment card data.

### Proposed model groups

| Domain | Models |
| --- | --- |
| Identity | User, AdminUser, OtpCode, Address |
| Catalogue | Category, Product, ProductImage, ProductVariant, Tag, ProductTag, Bundle, BundleItem |
| Stock and authenticity | StockAdjustment, Batch, LabResult |
| Cart and offers | Cart, CartItem, Coupon, CouponRedemption |
| Transactions | Order, OrderItem, OrderStatusHistory, Payment, Refund, Shipment |
| Engagement and operations | Review, ReviewImage, NotificationLog, BulkEnquiry, Setting |

A product owns variants. Each variant owns stock and batches. A batch owns test results and a report reference. Orders belong to customers and preserve address and item snapshots. Record shipped batches where available. Mandatory allocation, FEFO, QR verification and granular staff roles remain optional extensions.

## 9. Module-wise development sequence

This is a planning reference. Implement only requested modules and their dependencies. Deliver the admin controls needed by each module alongside it.

| Phase | Deliverable and completion criteria |
| --- | --- |
| 1. Stabilization | Address the launch blockers in section 7, identify Express consumers, baseline the UI and add regression checks for failed requests and unauthorized access |
| 2. Foundation | Introduce validated configuration, PostgreSQL, Prisma migrations, durable uploads, Redis and workers. Rehearse and reconcile the existing data import |
| 3. Catalogue and inventory | Manage categories, badges, media, SKU, price, MRP, dimensions, weight, active flags, stock changes with reasons, tags and bundles. Verify one product edit across every storefront view |
| 4. Batch verification | Manage packing and expiry dates, laboratory, test date, parameters, results and PDF. Support active batches and exact historical lookup at `/lab-reports`. Unknown codes offer contact help. Missing reports show unavailable |
| 5. Identity and accounts | Implement mobile OTP via WhatsApp with SMS fallback, five-minute expiry, five attempts maximum and mobile/IP limits. Add `/login`, `/account`, profile, address book and guest cart merge. Keep customer and admin sessions separate |
| 6. Cart and checkout | One coupon per order, minimums and caps are enforced. Add validity dates, usage limits, gift and shipping settings. Verify mobile, address, serviceability and COD eligibility. Reserve stock atomically at confirmation and release on failure or cancellation |
| 7. Orders and payments | Add Razorpay UPI, cards, net banking, verified COD, payment history, refunds, invoices and order pages. Verify signatures, provider identifiers, amount and currency. Process captured, failed and refunded events idempotently |
| 8. Fulfilment | Queue Shiprocket creation, courier choice, AWB and labels. Validate tracking webhooks, update the timeline and support cancellation and returns. Use cached pincode results or queue a lookup. Keep availability pending on timeout |
| 9. Notifications and reviews | Queue WhatsApp confirmations, tracking, delivery, review requests and eligible abandoned-cart reminders. Retry with backoff and log delivery outcomes. Verify delivered purchases, accept ratings 1–5, moderate photos and recalculate approved ratings |
| 10. Administration | Build on the existing reporting workspace. Add verified revenue, per-variant alerts, registered customer records, staff activation, settings and bulk enquiry follow-up |
| 11. Content and acquisition | Publish approved shipping, returns, privacy and terms pages. Add accurate product, breadcrumb, organization and FAQ metadata. Implement consent-aware GA4, Meta Pixel and queued Conversions API events with shared event IDs, plus `/feeds/google.xml` |
| 12. Release | Verify critical journeys, access controls, provider sandboxes, accessibility, performance, backups, restore, deployment and client acceptance |

### Workflow rules

- Orders move through PENDING_PAYMENT when relevant, CONFIRMED, PACKED, SHIPPED, OUT_FOR_DELIVERY and DELIVERED. Support CANCELLED, RETURN_REQUESTED, RETURNED and REFUNDED where applicable. Record timestamp and source for each change.
- Bulk enquiries at `/bulk-orders` capture name, business, mobile, city, product, quantity and message. Track new, contacted, quoted, won or lost with notes and staff notifications.
- Queue WhatsApp sends, Shiprocket calls and Meta Conversions API events outside web requests. Recheck consent and eligibility when each delayed job runs. The brief suggests configurable defaults of one hour for abandoned carts and three days after delivery for review requests.
- Track product views, add to cart, checkout start, payment information and confirmed purchases. Deduplicate browser and server events. Avoid counting a confirmation page reload as another sale.

## 10. Verification and handoff

- Run the checks relevant to the changed module. Use the type command in section 2 and available lint, formatting, test and build scripts when configured. Use fixtures or provider sandboxes. Avoid live charges, shipments or messages in tests.
- Verify that switching sizes updates price, stock and the correct batch together. Check older and unknown batch numbers. Public results must exclude customer and order information.
- Test failed saves, checkout retries, coupon boundaries, repeated cart merges, simultaneous attempts to buy the last unit, replayed webhooks and notification retries. Verify one reservation, one shipment and one purchase event.
- Check unauthenticated and non-admin requests, customer ownership of orders, addresses and invoices, session expiry, CSRF protection and upload validation. Verify consent withdrawal and account deletion flows.
- Test at 320px through desktop, including Android Chrome, iOS Safari, Edge and Firefox. Check keyboard navigation, contrast, labels, alt text and WCAG 2.1 AA basics. Target mobile Lighthouse performance of 90+ and LCP below 2.5 seconds on 4G for home and product pages.
- Verify daily production backups and rehearse restoration before release. Report changed files, checks run, skipped checks, setup or migration steps, outstanding decisions and which integrations were simulated or verified.

## 11. Decisions still needed

Confirm the final catalogue including ghee, variants, prices, weights, stock, approved images, batch documents and claims. Confirm shipping and gift thresholds, COD fee and cap, return and refund terms, GSTIN, HSN codes and invoice requirements. Select hosting, storage, WhatsApp and SMS providers. Arrange merchant, courier and analytics accounts through secure configuration when needed.

The original brief excludes running campaigns, ongoing content writing, a blog CMS, marketplace integration, international shipping, multilingual support, native mobile apps, subscriptions and affiliate systems. The client subsequently requested the blog CMS and category manager. Preserve both and the existing wishlist.
