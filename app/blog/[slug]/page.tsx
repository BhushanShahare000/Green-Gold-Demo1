import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publishedPosts } from '@/lib/contentStore';
import { SITE_URL, SITE_NAME } from '@/lib/seo';
import { cache } from 'react';
export const dynamic = 'force-dynamic';

type Props = { params: { slug: string } };

// One published record drives the visible article, metadata and social previews.
const getPost = cache((slug: string) => publishedPosts().find((p) => p.slug === slug) ?? notFound());
export function generateMetadata({ params }: Props) {
  const post = getPost(params.slug);
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.intro;
  const url = '/blog/' + post.slug;
  return {
    title: post.seoTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      images: [{ url: post.image, alt: post.alt }],
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
    twitter: { card: 'summary_large_image', title, description, images: [post.image] },
  };
}
export default function ArticlePage({ params }: Props) {
  const post = getPost(params.slug);
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 text-[#16271b] sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.seoDescription || post.intro,
            url: SITE_URL + '/blog/' + post.slug,
            image: new URL(post.image, SITE_URL).href,
            articleSection: post.category,
            publisher: { '@type': 'Organization', name: SITE_NAME },
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
          }).replace(/</g, '\\u003c'),
        }}
      />
      <Link href="/blog" className="text-sm font-semibold text-[#805b17] hover:underline">
        &larr; The Apothecary
      </Link>
      <h1 className="my-6 font-serif text-5xl font-semibold sm:text-6xl">{post.title}</h1>
      <p className="text-lg leading-8">{post.intro}</p>
      <div className="relative my-9 aspect-[3/2] overflow-hidden rounded-2xl">
        <Image
          src={post.image}
          alt={post.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 728px"
          className="object-cover"
        />
      </div>
      {post.sections.map(([heading, body], index) => (
        <section key={index} className="mt-8">
          <h2 className="mb-2 font-serif text-3xl font-semibold">{heading}</h2>
          <p className="leading-8 whitespace-pre-line">{body}</p>
        </section>
      ))}
      <div className="mt-10 flex flex-wrap gap-6 border-t border-[#d8c7a3] pt-6 text-sm font-bold underline underline-offset-4">
        <Link href="/products">Explore products</Link>
        <Link href="/contact">Ask a question</Link>
      </div>
    </article>
  );
}
