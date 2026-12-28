import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { publishedPosts } from '@/lib/contentStore';
export const dynamic = 'force-dynamic';
export function generateMetadata() {
  const [latest] = publishedPosts();

  return {
    title: 'The Apothecary',
    description: 'Practical guides to choosing sandalwood, reading pack labels and gifting chandan.',
    alternates: { canonical: '/blog' },
    openGraph: {
      title: 'The Apothecary',
      url: '/blog',
      images: [latest?.image ?? '/images/brand/logo.png'],
    },
  };
}
export default function BlogPage() {
  const posts = publishedPosts();
  return (
    <div className="bg-[#fcfbf7] text-[#16271b]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-10 sm:py-20">
        <header className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#805b17]">
            Green Gold Organics
          </p>
          <h1 className="mt-3 font-serif text-5xl font-semibold sm:text-7xl">
            The <em>Apothecary</em>
          </h1>
        </header>
        {!posts.length && <p className="text-center">No articles have been published yet.</p>}
        <div className="grid gap-10 sm:grid-cols-2">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group overflow-hidden rounded-2xl focus-visible:outline-offset-4 ${i === 0 ? 'grid bg-[#16271b] text-[#fcfbf7] sm:col-span-2 md:grid-cols-2' : ''}`}
            >
              <div
                className={`relative overflow-hidden bg-[#f1e9da] ${i === 0 ? 'min-h-64 md:min-h-96' : 'aspect-[3/2] rounded-2xl'}`}
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1152px) 50vw, 536px"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className={i === 0 ? 'self-center p-7 sm:p-12' : 'pt-6 pb-2'}>
                <p
                  className={`text-xs font-bold uppercase tracking-widest ${i === 0 ? 'text-[#f5dfb0]' : 'text-[#805b17]'}`}
                >
                  {post.category}
                </p>
                <h2 className="mt-3 font-serif text-4xl font-semibold">{post.title}</h2>
                <p className="mt-4 text-sm leading-7">{post.intro}</p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-[#c89b3c] pb-1 text-sm font-bold">
                  Read guide <ArrowUpRight size={16} aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
