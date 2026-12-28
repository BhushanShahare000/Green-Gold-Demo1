import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { getStore } from '@/lib/db';
import StorefrontChrome from '@/components/StorefrontChrome';
import { generateOrganizationJsonLd, generateWebsiteJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL('https://greengoldorganics.in'),
  title: {
    default:
      'Green Gold Organics | 100% Pure Mysore Sandalwood (Chandan), Sticks, Powder & Forest Botanicals',
    template: '%s | Green Gold Organics',
  },
  description:
    'Shop authentic 100% pure Mysore Sandalwood (Chandan) sticks, cold-milled Chandan powder in eco-friendly Kraft pouches, luxury sliding drawer gift sets, and pure Vedic skincare botanicals. Ethically harvested, lab-certified purity.',
  keywords: [
    'Green Gold Organics',
    'Chandan',
    'Mysore Sandalwood',
    'Pure Chandan Powder',
    'Chandan Sticks',
    'Chandan Lakdi',
    'Sandalwood Gift Box',
    'Santalum Album',
    'Rakta Chandan',
    'Sandalwood Essential Oil',
    'Ayurvedic Chandan Ubtan',
    'Vedic Aromatics',
    'Natural Sandalwood Sahana',
  ],
  authors: [{ name: 'Green Gold Organics' }],
  creator: 'Green Gold Organics',
  publisher: 'Green Gold Organics',
  icons: {
    icon: '/images/brand/logo.png',
    apple: '/images/brand/logo.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://greengoldorganics.in',
    siteName: 'Green Gold Organics',
    title: 'Green Gold Organics | 100% Pure Mysore Sandalwood (Chandan) & Sacred Botanicals',
    description:
      'Experience authentic mature Mysore Sandalwood sticks, pure cold-milled Chandan powder in Kraft pouches, and heirloom luxury gift boxes.',
    images: [
      {
        url: '/images/brand/logo.png',
        width: 1200,
        height: 630,
        alt: 'Green Gold Organics Pure Sandalwood Heritage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Green Gold Organics | Pure Mysore Chandan & Organics',
    description:
      'Buy 100% authentic Mysore Sandalwood sticks, pure Chandan powder, and luxury collector boxes directly from Green Gold Organics.',
    images: ['/images/brand/logo.png'],
  },
  alternates: {
    canonical: 'https://greengoldorganics.in',
  },
};

// Render the current collection menu on each new request.
export const dynamic = 'force-dynamic';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const store = getStore();
  // Only the existing public promotion may appear in storefront banners.
  const offer = store.coupons.find((c) => c.active && c.code === 'CHANDAN10');
  const promotion = offer
    ? 'Use ' +
      offer.code +
      ' for ' +
      (offer.type === 'fixed' ? '₹' + offer.value : offer.value + '%') +
      ' off' +
      (offer.minimum ? ' on orders of ₹' + offer.minimum + ' or more' : '') +
      (offer.maxDiscount ? ' (up to ₹' + offer.maxDiscount + ')' : '')
    : '';
  const categories = store.categories.map(({ name, slug }) => ({ name, slug }));
  const organizationJsonLd = generateOrganizationJsonLd();
  const websiteJsonLd = generateWebsiteJsonLd();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-[#fcfbf7] text-[#1a241d] selection:bg-[#c89b3c] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <CartProvider promotion={promotion}>
          <WishlistProvider>
            <StorefrontChrome categories={categories}>{children}</StorefrontChrome>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
