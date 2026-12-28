'use client';
import { Star, Trash2 } from 'lucide-react';
import type { Review } from '@/lib/types';
import { card, title, muted, row, date, Empty } from './ui';
import { useAdmin } from './actions';
import Filters, { useSearch } from './Filters';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}
// Search both lists together while keeping review removal explicit.
export default function Community({
  reviews,
  enquiries,
  products,
}: {
  reviews: Review[];
  enquiries: Enquiry[];
  products: { id: string; name: string }[];
}) {
  const { change } = useAdmin();
  const search = useSearch();
  const { matches } = search;
  const messages = enquiries.filter((e) => matches(e.name, e.email, e.message, e.phone));
  const comments = reviews.filter((r) => matches(r.userName, r.comment, r.title));
  // The API independently checks the admin cookie before deletion.
  function deleteReview(id: string) {
    if (confirm('Remove this review?'))
      void change('/api/reviews?id=' + encodeURIComponent(id), 'DELETE', 'Review removed');
  }
  return (
    <>
      <Filters tab="Community" search={search} />
      <div className="grid gap-5 xl:grid-cols-2 items-start">
        <section className={card}>
          <h2 className={title + ' p-5'}>Enquiries ({messages.length})</h2>
          {!messages.length && <Empty>No matching enquiries.</Empty>}
          {messages.map((e) => (
            <div className={row} key={e.id}>
              <div>
                <b>{e.name}</b> · {date(e.createdAt)}
                <p className={muted}>
                  {e.phone} · {e.email}
                </p>
                <p className="mt-2">{e.message}</p>
              </div>
            </div>
          ))}
        </section>
        <section className={card}>
          <h2 className={title + ' p-5'}>Reviews ({comments.length})</h2>
          {!comments.length && <Empty>No matching reviews.</Empty>}
          {comments.map((r) => (
            <div className={row} key={r.id}>
              <div className="flex-1">
                <b>{r.userName}</b> · <Star className="inline text-[#9a7220]" size={14} /> {r.rating}/5
                <p className={muted}>
                  {products.find((p) => p.id === r.productId)?.name || r.productId} · {r.date}
                </p>
                <p className="mt-2">
                  {r.title} {r.comment}
                </p>
              </div>
              <button
                className="p-2 text-red-800"
                aria-label={'Delete review by ' + r.userName}
                onClick={() => deleteReview(r.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
