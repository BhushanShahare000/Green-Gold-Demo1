'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import type { Article } from '@/lib/content';
import { useAdmin } from './actions';
import { action, field, card, row, muted, Empty } from './ui';
import Filters, { useSearch } from './Filters';
import ArticleEditor from './ArticleEditor';

// Drafts stay inside the authenticated editor until explicitly published.
export default function Blog({ posts }: { posts: Article[] }) {
  const [editing, setEditing] = useState<Article | 'new' | null>(null);
  const [filter, setFilter] = useState('');
  const search = useSearch();
  const { change } = useAdmin();
  const visible = posts.filter(
    (post) =>
      search.matches(post.title, post.category, post.slug) &&
      (!filter || post.published === (filter === 'published')),
  );
  if (editing)
    return (
      <ArticleEditor
        article={editing === 'new' ? undefined : editing}
        close={() => {
          setEditing(null);
          setFilter('');
          search.setQuery('');
        }}
      />
    );
  return (
    <>
      <div className="flex flex-wrap justify-between gap-3">
        <Filters tab="The Apothecary" search={search} filtered={!!filter} reset={() => setFilter('')}>
          <select
            className={field}
            aria-label="Publication status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All articles</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </Filters>
        <button className={action} onClick={() => setEditing('new')}>
          <Plus size={16} />
          New article
        </button>
      </div>
      <section className={card}>
        {!visible.length && <Empty>No matching articles.</Empty>}
        {visible.map((post) => (
          <div className={row} key={post.id}>
            <img src={post.image} className="rounded-xl w-16 h-16 object-cover" alt="" />
            <div className="flex-1 basis-44">
              <b>{post.title}</b>
              <p className={muted}>
                {post.category} · {post.published ? 'Published' : 'Draft'}
              </p>
              {post.published && (
                <Link className="underline text-xs" href={'/blog/' + post.slug}>
                  View article
                </Link>
              )}
            </div>
            <button className={field} onClick={() => setEditing(post)}>
              Edit
            </button>
            <button
              className={field}
              onClick={() => {
                if (!post.published || confirm('Remove this article from the public blog?'))
                  void change(
                    '/api/admin/blog',
                    'PUT',
                    post.published ? 'Article moved to drafts' : 'Article published',
                    { ...post, published: !post.published },
                  );
              }}
            >
              {post.published ? 'Unpublish' : 'Publish'}
            </button>
            <button
              className="text-red-800 p-2"
              onClick={() => {
                if (confirm('Permanently delete “' + post.title + '”?'))
                  void change('/api/admin/blog', 'DELETE', 'Article deleted', { id: post.id });
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
