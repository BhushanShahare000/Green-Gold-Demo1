# Green Gold Organics | Storefront and launch review

28 December 2026 ? Green-Gold-Demo1 ? Compared with context.md

**Keep checkout in demo use.** Prepaid orders still need payment verification and the confirmation page needs authorized order lookup.

## Heritage

Use /admin/heritage to edit the story, highlights, sustainability section, collection button, gallery and image descriptions. Review the search preview and select Publish changes to update /about immediately. The first photo is used for social sharing. Check sourcing, certification and replanting claims against supporting documents before launch.

## Homepage and blog

The homepage leads with a product showcase, followed by a moving strip, trust badges, featured products, categories, product stories, sample reviews and a newsletter. The existing forest green, ivory and gold styling carries through to the new blog. This assessment covers code and rendered HTML. Visual layout and motion still need device testing.

1. Keep the product link prominent on the first mobile screen. Add a batch lookup action once matching reports are available. Check the animated sections with reduced motion and slow connections.
2. Replace sample testimonials and verify purity and certification claims against client evidence before launch. Add FAQs using approved delivery, return and product information.
3. Connect the newsletter to a consent-aware subscriber store or hide the form. Currently components/NewsletterForm.tsx only changes local state.
4. Use /admin/blog to edit the three original guides or add new ones. Publish after checking the introduction, cover image, alt text, article sections and search preview. Drafts are private. A changed slug requires updating old links.

## Launch blockers in priority order

| Priority | Evidence in this project | Required outcome |
| --- | --- | --- |
| 1 | Checkout now preserves carts on request failure. The success page still relies on URL parameters. | Load the authorized saved order. Ensure a retry cannot create a duplicate. Prevent unreadable records from being replaced by sample data. |
| 2 | app/api/orders/route.ts checks prices, quantities, coupons and shipping but marks non-COD orders paid immediately. | Reprice each variant on the server, validate quantities, discounts, fees and stock. Verify COD by OTP. Confirm prepaid orders through verified Razorpay events with amount and currency checks. Test repeated events. |
| 3 | The separate server.js reads the same store and returns orders without the Next.js admin check. lib/adminAuth.ts has fallback secrets. | Retire the duplicate server or enforce equivalent checks. Require configured secrets in production. Test admin and customer data access. |
| 4 | The shared Next.js catalogue now drives listing, details, search, category navigation and the sitemap. | Review fixed promotional links when retiring original products. |
| 5 | No batch records, lookup page or published report flow. | Admins can upload and publish a PDF per variant and batch. A buyer can retrieve the exact printed batch, including older ones. Missing reports get a clear contact option. |

## Remaining roadmap

| Area | Current state | Pending |
| --- | --- | --- |
| Infrastructure | Next.js 14.2.35 lockfile, React 18, Tailwind 3, local JSON and uploads. README describes Indo Herbals. | Reconcile the target stack with this repo. Plan a backed-up migration to PostgreSQL and Prisma, durable media storage, validation, Redis and BullMQ workers with retries. Update setup instructions. |
| Catalogue | Use /admin/categories to create, rename or remove empty categories. Add product preselects the chosen collection. Product editing, filtering and image uploads are available. | Variant SKUs, stock and shipping dimensions, managed combos, stock adjustment history, collection tabs and pagination. |
| Cart and account | Local cart, wishlist and managed fixed or percentage discounts with minimums and caps. | OTP login with SMS fallback, cart merge, saved addresses, order history, invoices, repeat orders and customer coupon limits. |
| Orders | Address form, order records and basic admin status updates. | Sequential GGO numbers, price snapshots in paise, atomic reservation and release, status history, cancellations, returns and refunds. |
| Fulfilment | No Shiprocket workflow found. | Verify pincode and COD coverage, choose courier, create shipment, print label, record AWB and synchronise tracking via webhooks. |
| Communications | Contact form and enquiry list. | Bulk enquiry fields and follow-up stages, WhatsApp order updates, opt-in reminders, delivery logs and review requests. |
| Reviews | Submission and deletion exist. Product pages use sample reviews. | Verify delivered purchases, support photos and approval, recalculate ratings and display only approved reviews. |
| Admin | Sign-in, reports, product-level stock alerts, category management, coupon CRUD and activation, publishing, orders and community tools. | Customer records, staff management, settings, coupon expiry and redemption history, policies and fulfilment actions. |
| SEO and reporting | Metadata, structured data helpers, robots and sitemap exist. | Verify live product and rating data, add consent controls, GA4 events, deduplicated Meta Pixel and CAPI events and Merchant Center feed. |
| Release checks | TypeScript, blog routes, Heritage publishing, SEO and mobile width checks passed. | Approved shipping, returns, privacy and terms pages, deletion requests, backups and restore test, mobile and keyboard QA, browser coverage, performance and payment sandbox tests. |

## Decisions needed from the business

Confirm the catalogue, weights, pricing, batch documents, shipping threshold, gift rules, COD fee and cap, refund terms, GST invoice details, hosting, storage, WhatsApp and SMS providers. Confirm editorial copy before public release.

## Verification scope

The running development server returned HTTP 200 for the homepage, blog index, three articles and sitemap. An unknown article returned 404. All three article URLs appeared in the sitemap. TypeScript passed with no emit. An isolated production build passed. Chrome checks exercised category and product creation, renaming, search, publishing, SEO, draft privacy and deletion on test records. No payments, messages or shipments were initiated.
