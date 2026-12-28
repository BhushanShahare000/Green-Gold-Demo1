import Link from 'next/link';
import { IndianRupee, ShoppingBag, Wallet, Clock3, Boxes, ArrowRight } from 'lucide-react';
import type { Order, Product } from '@/lib/types';
import { card, title, muted, money, pending, low, available, Empty } from './ui';
import { adminUrl } from './routes';

// Aggregate order values on the server. These amounts do not verify payment.
export default function Overview({
  inPeriod,
  products,
  period,
}: {
  inPeriod: Order[];
  products: Product[];
  period: number;
}) {
  const sum = (orders: Order[]) => orders.reduce((s, o) => s + Number(o.total || 0), 0);
  // Count cancellations separately from the value and payment mix.
  const active = inPeriod.filter((o) => o.orderStatus !== 'CANCELLED');
  const total = sum(active);
  const cod = active.filter((o) => o.paymentMethod === 'COD').length;
  const share = active.length ? (100 * cod) / active.length : 0;
  // Combine order snapshots before ranking by units sold.
  const sales = new Map<string, { name: string; qty: number }>();
  for (const o of active)
    for (const item of o.items) {
      // Older orders can carry an earlier ID alongside the current product snapshot.
      const key = item.product?.id || item.productId;
      const current = sales.get(key) ?? {
        name: item.product?.name || products.find((p) => p.id === key)?.name || key,
        qty: 0,
      };
      current.qty += Number(item.quantity);
      sales.set(key, current);
    }
  const best = Array.from(sales.values())
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 4);
  // The final metric links to the pending queue.
  const metrics = [
    {
      name: 'Order value',
      value: money(total),
      icon: IndianRupee,
      detail: 'Excludes cancellations',
    },
    {
      name: 'Orders',
      value: inPeriod.length,
      icon: ShoppingBag,
      detail: inPeriod.length - active.length + ' cancelled',
    },
    {
      name: 'Average order',
      value: money(active.length ? total / active.length : 0),
      icon: Wallet,
      detail: 'Per active order',
    },
    {
      name: 'Pending orders',
      value: active.filter(pending).length,
      icon: Clock3,
      detail: 'Placed or processing',
    },
  ];
  return (
    <>
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {metrics.map(({ name, value, icon: Icon, detail }, i) => (
          <Link
            key={name}
            className={
              (i === 0 ? 'bg-[#193b2b] text-white rounded-2xl' : card) +
              ' text-left p-3 sm:p-5 hover:ring-1 hover:ring-[#c89b3c]'
            }
            href={adminUrl('Orders', period, i === 3)}
          >
            <div className="flex items-center justify-between text-xs gap-1 font-semibold">
              {name}
              <Icon size={17} className="text-[#bd913b] shrink-0" />
            </div>
            <p className="font-semibold text-xl sm:text-[28px] leading-tight my-3 tracking-tight">
              {value}
            </p>
            <span className={'text-[11px] ' + (i === 0 ? 'text-[#f5dfb0]' : 'text-[#636b60]')}>
              {detail}
            </span>
          </Link>
        ))}
      </section>
      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <section className={card + ' p-5 sm:p-6'}>
          <h2 className={title}>Top products</h2>
          <p className={muted}>Units ordered · excluding cancellations</p>
          {!best.length ? (
            <Empty>No products ordered in this period.</Empty>
          ) : (
            <div className="mt-5 space-y-4">
              {best.map(({ name, qty }, i) => (
                <div key={i}>
                  <div className="flex justify-between gap-3 text-xs font-semibold mb-2">
                    <span>{name}</span>
                    <span>{qty}</span>
                  </div>
                  <div className="rounded-full bg-[#f3eee2] h-2">
                    <div
                      style={{
                        width: (100 * qty) / best[0].qty + '%',
                      }}
                      className={'h-full rounded-full ' + (i === 0 ? 'bg-[#b68935]' : 'bg-[#39664c]')}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
        <section className={card + ' p-5 sm:p-6'}>
          <h2 className={title}>Payment methods</h2>
          <p className={muted}>Selected at checkout · excludes cancellations</p>
          {active.length ? (
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6">
              <div
                className="w-32 h-32 rounded-full grid place-items-center"
                style={{
                  background: 'conic-gradient(#24523c ' + share + '%, #d4ac58 0)',
                }}
              >
                <div className="bg-white w-24 h-24 rounded-full grid place-content-center text-center">
                  <strong className="text-2xl">{active.length}</strong>
                  <span className={muted}>Orders</span>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  ['Cash on delivery', cod],
                  ['Online', active.length - cod],
                ].map(([name, count], i) => (
                  <div key={name} className="flex items-center gap-2 text-xs">
                    <span className={'rounded-full w-2 h-2 ' + (i ? 'bg-[#d4ac58]' : 'bg-[#24523c]')} />
                    {name}
                    <b className="ml-auto pl-2">{count}</b>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Empty>No active orders.</Empty>
          )}
        </section>
      </div>
      <Link
        href={adminUrl('Inventory')}
        className={card + ' flex flex-wrap gap-3 items-center p-4 w-full text-left'}
      >
        <Boxes className="text-[#876522]" size={20} />
        <b>Inventory</b>
        <span>{products.filter(low).length} low stock</span>
        <span>·</span>
        <span>{products.filter((p) => !available(p)).length} unavailable</span>
        <ArrowRight className="ml-auto" size={16} />
      </Link>
    </>
  );
}
