import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { products, categories, sampleReviews } from '@/lib/data/products';
import { generateProductJsonLd, generateBreadcrumbJsonLd } from '@/lib/seo';
import ProductDetailClient from './ProductDetailClient';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) {
    return {
      title: 'Product Not Found | Green Gold Organics',
    };
  }

  const title = `${product.name} - Price ₹${product.price} | Green Gold Organics`;
  const description = `${product.shortDescription} 100% pure Mysore Sandalwood and certified organic botanicals. Order online from Green Gold Organics with fast insured delivery.`;

  return {
    title,
    description,
    keywords: [
      ...product.tags,
      product.name,
      'Green Gold Organics',
      'Mysore Sandalwood',
      'Pure Chandan',
      'Ayurvedic Skincare',
      'buy online India',
    ],
    openGraph: {
      title,
      description,
      url: `https://greengoldorganics.in/products/${product.slug}`,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.image],
    },
    alternates: {
      canonical: `https://greengoldorganics.in/products/${product.slug}`,
    },
  };
}

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const productJsonLd = generateProductJsonLd(product);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: product.category, url: `/products?category=${product.categorySlug}` },
    { name: product.name, url: `/products/${product.slug}` },
  ]);

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const productReviews = sampleReviews.filter((r) => r.productId === product.id);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ProductDetailClient
        product={product}
        relatedProducts={
          relatedProducts.length > 0
            ? relatedProducts
            : products.filter((p) => p.id !== product.id).slice(0, 4)
        }
        initialReviews={productReviews.length > 0 ? productReviews : sampleReviews.slice(0, 2)}
      />
    </>
  );
}

