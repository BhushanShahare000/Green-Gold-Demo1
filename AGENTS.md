# AGENTS.md — Green Gold Organics

Project instructions and architecture guide for AI coding agents working in `d:\GreenGold`.

---

## 1. Tech Stack & Commands
- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling & Motion:** Tailwind CSS (`tailwind.config.js`), GSAP + `@gsap/react` (`lib/gsap.ts`), `lucide-react`
- **Auth:** `bcryptjs` + `jsonwebtoken` (`httpOnly` JWT cookie)
- **Commands:**
  - `npm run dev` — cleans `.next` (`npm run clean`) and starts `next dev`
  - `npm run build` — production build (`next build`)
  - `npm run start` — starts production server (`next start`)
- **Windows / `.next` Note:** Do **not** run `npm run clean` or `npm run build` while `npm run dev` is actively running in another terminal—overwriting `.next` causes missing webpack chunk errors (`Cannot find module './xxx.js'`). Stop `next dev` first, or restart `npm run dev` afterward.

---

## 2. Design System & UI/UX Conventions
- **Palette (harmonized with `public/images/brand/logo.png`):**
  - Canvas / Surfaces: `#fcfbf7` (linen white), `#f7f2e8` (warm cream), `#f1e9da` (sand)
  - Primary Ink / Buttons: `#16271b` (deep forest ink) with `#f5dfb0` (champagne text)
  - Gold Accents / Borders: `#c89b3c`, `#9a7220`, `#d8c7a3`, `#e6dac3`
- **Typography:** `Cormorant Garamond` (editorial serif, italic highlights) + `Plus Jakarta Sans` (clean sans) loaded via Google Fonts `<link>` tags in `app/layout.tsx` (`next/font/google` is intentionally avoided so offline builds succeed).
- **Audio:** Keep the site silent (no Web Audio / click sound effects).
- **Cart & Transitions:** `CartContext` (`context/CartContext.tsx`) uses immutable functional state updates; `CartDrawer` (`components/CartDrawer.tsx`) stays mounted for smooth slide/backdrop transitions and supports `CHANDAN10`, `GOLD10`, `AYUR10`, `GOLD20`, `HERBAL20`, and `FIRST50` coupons.
- **Responsiveness:** All storefront and `/admin` views must work cleanly from `320px` mobile up to desktop.

---

## 3. Data & Persistence
- **Current Storage:** Local JSON file at `data/store.json`, read/written via `lib/db.ts` and seeded from `lib/data/products.ts`.
- **Important:** `data/store.json` and local file uploads (`public/images/products/uploads/`) persist on local/VPS Node servers, **not** on ephemeral serverless platforms (e.g., Vercel). When migrating to production cloud hosting, replace `lib/db.ts` with PostgreSQL/Prisma (or MongoDB) and store uploaded images in object storage (Supabase Storage / Cloudinary / S3).

---

## 4. Hidden Standalone Admin (`/admin`)
- **Public UI Isolation:** Do **not** add `/admin` links to `Navbar.tsx` or `Footer.tsx`. `StorefrontChrome.tsx` hides the storefront chrome (`AnnouncementBar`, `Navbar`, `CartDrawer`, `ChandanCursorAndSound`, `Footer`) on `/admin*`.
- **Search Blocking:** `app/robots.ts` disallows `/admin` and `/api/`, and `app/admin/layout.tsx` sets `robots: { index: false, follow: false }`.
- **Authentication (`lib/adminAuth.ts`):**
  - Uses `gg_admin_session` `httpOnly` cookie signed with `JWT_SECRET`.
  - Default credentials & recovery key live in `.env.local` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_RESET_KEY`, `JWT_SECRET`); updated password hashes persist in `data/store.json`.
  - Auth routes: `/api/admin/login`, `/api/admin/logout`, `/api/admin/session`, `/api/admin/reset-password`.
- **Protected Admin Endpoints (require valid admin cookie, otherwise return `401`):**
  - `POST /api/products`, `PUT /api/products/[id]`, `DELETE /api/products/[id]`
  - `GET /api/orders`, `GET /api/orders/[id]`, `PATCH /api/orders/[id]`
  - `GET /api/contact`, `DELETE /api/reviews`
  - `POST /api/upload` (saves JPG/PNG/WEBP up to 5 MB to `public/images/products/uploads/`)
- **Public Customer Endpoints:** `GET /api/products`, `GET /api/products/[id]`, `POST /api/orders`, `POST /api/contact`, `GET /api/reviews`, `POST /api/reviews`, `GET /api/categories`, `GET /api/coupons`, `GET /api/health`.

---

## 5. SEO & Performance
- Canonical domain is `https://greengoldorganics.in` (`lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/products/[slug]/page.tsx`).
- `next.config.js` enables `AVIF`/`WebP` image optimization, `compress: true`, `poweredByHeader: false`, and immutable caching for `/images/*`. Prefer `next/image` with explicit `sizes` for product and category grids.
