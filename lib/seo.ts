import { Product } from './types';

export const SITE_NAME = 'Green Gold Organics';
export const SITE_URL = 'https://greengoldorganics.in';
export const DEFAULT_DESCRIPTION =
  'Green Gold Organics - 100% Pure Mysore Sandalwood (Chandan), authentic sandalwood sticks, cold-milled chandan powders, luxury gift boxes, and sacred Vedic forest botanicals.';

export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Green Gold Organics',
    alternateName: 'Green Gold Sandalwood & Forest Organics',
    url: SITE_URL,
    logo: `${SITE_URL}/images/brand/logo.png`,
    description:
      'Green Gold Organics is a premier purveyor of 100% pure authentic Mysore Sandalwood (Chandan), hand-tied mature sandalwood sticks, pure cold-milled powders in Kraft pouches, luxury gift boxes, and classical Ayurvedic forest preparations.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mysore & Nagpur',
      addressRegion: 'Karnataka & Maharashtra',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9421708516',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi', 'kn', 'mr'],
    },
    sameAs: ['https://www.instagram.com/greengoldorganics', 'https://www.facebook.com/greengoldorganics'],
  };
}

export function generateWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Green Gold Organics Store',
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/products?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateProductJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.gallery && product.gallery.length ? product.gallery : [product.image],
    description: product.shortDescription,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: 'Green Gold Organics',
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      priceValidUntil: '2028-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Green Gold Organics',
      },
    },
    aggregateRating:
      product.reviewsCount > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: product.rating.toString(),
            reviewCount: product.reviewsCount.toString(),
            bestRating: '5',
            worstRating: '1',
          }
        : undefined,
  };
}

export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
