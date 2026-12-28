import HeritageEditor from '../HeritageEditor';
import Blog from '../Blog';
import Categories from '../Categories';
import { countedCategories } from '@/lib/contentStore';
import { getStore } from '@/lib/db';
import Overview from '../Overview';
import Customers from '../Customers';
import Orders from '../Orders';
import Catalogue from '../Catalogue';
import Community from '../Community';
import Coupons from '../Coupons';
import { date } from '../ui';
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import AdminPanel from '../AdminPanel';
import { adminPaths, findTab } from '../routes';

export const dynamic = 'force-dynamic';

type Props = {
  params: { section: string };
  searchParams: { days?: string; status?: string };
};

// Use the allowlisted section name in browser titles.
export function generateMetadata({ params }: Props) {
  return { title: (findTab(params.section) ?? 'Admin') + ' | Store admin' };
}

// Select only the records required by the current view. Never serialize the store or admin hash.
function renderSection(
  tab: keyof typeof adminPaths,
  period: number,
  initialPending: boolean,
  now: Date,
  store: ReturnType<typeof getStore>,
) {
  if (tab === 'Heritage') return <HeritageEditor initial={store.heritage} />;
  if (tab === 'Coupons') return <Coupons coupons={store.coupons} />;
  const { products, orders: storedOrders, reviews, enquiries } = store;
  if (tab === 'The Apothecary') return <Blog posts={store.posts} />;
  if (tab === 'Categories') return <Categories categories={countedCategories(store)} />;
  if (tab === 'Products' || tab === 'Inventory') return <Catalogue tab={tab} products={products} />;
  if (tab === 'Community')
    return (
      <Community
        reviews={reviews}
        enquiries={enquiries ?? []}
        products={products.map(({ id, name }) => ({ id, name }))}
      />
    );

  // Show the latest order first in both customer histories and order lists.
  // Preserve historical snapshots and resolve a display name for older orders without one.
  const names = new Map(products.map((p) => [p.id, p.name]));
  const orders = storedOrders
    .map((order) => ({
      ...order,
      items: order.items.map((item) => ({
        ...item,
        displayName: item.product?.name || names.get(item.productId) || item.productId,
      })),
    }))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  if (tab === 'Customers') return <Customers orders={orders} />;

  // Compare calendar days in India, including today and the first day in the range.
  const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' });
  const today = calendar.format(now);
  const start = calendar.format(new Date(+now - (period - 1) * 86400000));
  const selected = period
    ? orders.filter((order) => {
        const placed = calendar.format(new Date(order.createdAt));
        return placed >= start && placed <= today;
      })
    : orders;

  // Send all payment options even when a date filter has narrowed the list.
  if (tab === 'Orders')
    return (
      <Orders
        orders={selected}
        period={period}
        initialPending={initialPending}
        methods={Array.from(new Set(orders.map((o) => o.paymentMethod)))}
      />
    );
  // Server-render report totals. Only recent rows need interactive order details.
  const recent = selected.filter((order) => order.orderStatus !== 'CANCELLED').slice(0, 5);
  return (
    <>
      <Overview inPeriod={selected} products={products} period={period} />
      <Orders overview orders={recent} period={period} />
    </>
  );
}

// Verify the cookie before reading any business records.
export default function AdminSection({ params, searchParams }: Props) {
  const tab = findTab(params.section);
  if (!tab) notFound();
  const session = getAdminSession();
  if (!session.authenticated || !session.email) redirect('/admin?next=' + adminPaths[tab]);
  const days = Number(searchParams.days);
  const period = [1, 7, 30].includes(days) ? days : 0;
  const pending = searchParams.status === 'pending';
  const now = new Date();
  // Pass only the options needed by the product dialog, never the full store.
  const store = getStore();
  const options = ['Overview', 'Products', 'Inventory', 'Categories'].includes(tab)
    ? store.categories.map(({ name, slug }) => ({ name, slug }))
    : [];
  return (
    <AdminPanel
      categories={options}
      key={tab}
      tab={tab}
      email={session.email}
      period={period}
      today={date(now)}
    >
      {renderSection(tab, period, pending, now, store)}
    </AdminPanel>
  );
}
