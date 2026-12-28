import { useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Tags,
  BookOpen,
  Leaf,
  ShoppingBag,
  Package,
  Users,
  MessagesSquare,
  Ticket,
  KeyRound,
  LogOut,
  Plus,
  RefreshCw,
  ArrowUpRight,
  ChevronRight,
  CalendarDays,
  Boxes,
  Store,
} from 'lucide-react';
import { adminUrl, type Tab } from './routes';
import { field, action } from './ui';

// Route labels drive the mobile and desktop navigation.
const tabs = {
  Overview: LayoutDashboard,
  Orders: ShoppingBag,
  Products: Package,
  Categories: Tags,
  Heritage: Leaf,
  'The Apothecary': BookOpen,
  Inventory: Boxes,
  Customers: Users,
  Community: MessagesSquare,
  Coupons: Ticket,
};
type Props = {
  tab: Tab;
  period: number;
  today: string;
  email: string;
  loading: boolean;
  refresh: () => void;
  logout: () => void;
  password: () => void;
  add: () => void;
  children: React.ReactNode;
};

// The server supplies the section content. Only shell controls need client state.
export default function AdminWorkspace(props: Props) {
  const { tab, period } = props;
  const router = useRouter();
  // Keep the selected mobile link in view after deep links and history navigation.
  const activeLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    activeLink.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [tab]);
  const catalogue = tab === 'Products' || tab === 'Inventory';
  const showPeriod = tab === 'Orders' || tab === 'Overview';
  // Request the matching server report when the date range changes.
  const setPeriod = (days: number) => router.replace(adminUrl(tab, days), { scroll: false });
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#16271b] text-[13px] lg:grid lg:grid-cols-[226px_minmax(0,1fr)] [&_button:disabled]:opacity-50 [&_button:focus-visible]:outline-[#ad7824]">
      <aside className="bg-[#162b20] text-[#faf4e7] lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto flex flex-col px-4 lg:py-7">
        <div className="flex items-center gap-3 py-4 lg:pt-0 lg:pb-8 px-1">
          <img
            src="/images/brand/logo.png"
            alt=""
            className="w-11 h-11 rounded-full object-contain bg-[#faf5e8] p-1"
          />
          <div>
            <div className="font-serif text-[20px] whitespace-nowrap font-bold leading-none">
              Green Gold
            </div>
            <div className="text-[#e0bd73] text-[10px] tracking-[.32em] uppercase mt-1">Organics</div>
          </div>
          <button onClick={props.logout} className="lg:hidden ml-auto p-2" aria-label="Sign out">
            <LogOut size={18} />
          </button>
        </div>
        <p className="hidden lg:block text-[10px] tracking-[.2em] uppercase text-[#b8c2b8] mb-3 px-3">
          Store management
        </p>
        <nav
          aria-label="Admin sections"
          className="flex gap-1 overflow-x-auto lg:flex-col lg:shrink-0 pb-3"
        >
          {(Object.keys(tabs) as Tab[]).map((name) => {
            const Icon = tabs[name];
            return (
              <Link
                key={name}
                href={adminUrl(name, period)}
                ref={name === tab ? activeLink : undefined}
                aria-current={name === tab ? 'page' : undefined}
                className={
                  'flex shrink-0 gap-3 items-center px-3 py-3 rounded-xl font-semibold ' +
                  (tab === name ? 'bg-[#f5dfb0] text-[#16271b]' : 'text-[#e2e9df] hover:bg-white/10')
                }
              >
                <Icon size={17} />
                {name}
              </Link>
            );
          })}
        </nav>
        <div className="hidden lg:grid gap-4 mt-auto pt-6 px-2">
          <div className="border-t border-white/20 pt-5">
            <p className="text-[#f5dfb0] font-semibold">Administrator</p>
            <p className="text-xs break-all mt-1 text-[#c5cfc6]">{props.email}</p>
          </div>
          <button onClick={props.password} className="flex gap-3 items-center">
            <KeyRound size={16} />
            Change password
          </button>
          <button onClick={props.logout} className="flex gap-3 items-center">
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="px-4 sm:px-8 py-3 bg-[#fffefa] border-b border-[#e6dfce] flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-2 font-medium text-[#626e63]">
            <Store size={16} /> Store admin <ChevronRight size={14} />{' '}
            <b className="text-[#16271b]">{tab}</b>
          </span>
          <button className="lg:hidden p-2" aria-label="Change password" onClick={props.password}>
            <KeyRound size={17} />
          </button>
          <button
            className="ml-auto p-2"
            onClick={props.refresh}
            disabled={props.loading}
            aria-label="Refresh data"
            title="Refresh data"
          >
            <RefreshCw size={16} className={props.loading ? 'animate-spin' : ''} />
          </button>
          <Link href="/" className={field + ' flex gap-2 items-center'}>
            View store <ArrowUpRight size={15} />
          </Link>
        </header>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-5 [overflow-wrap:anywhere]">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div>
              <p className="text-[#85631e] uppercase text-[10px] tracking-[.2em] font-bold mb-1">
                {props.today} · IST
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
                {tab === 'Overview' ? 'Store overview' : tab}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {showPeriod && (
                <label className={field + ' flex gap-2 items-center'}>
                  <CalendarDays size={16} />
                  <select
                    className="bg-transparent"
                    aria-label="Date range"
                    value={period}
                    onChange={(e) => setPeriod(+e.target.value)}
                  >
                    <option value={0}>All time</option>
                    <option value={1}>Today</option>
                    <option value={7}>Last 7 days</option>
                    <option value={30}>Last 30 days</option>
                  </select>
                </label>
              )}
              {(catalogue || tab === 'Overview') && (
                <button className={action} onClick={props.add}>
                  <Plus size={17} />
                  Add product
                </button>
              )}
            </div>
          </div>
          {props.children}
        </div>
      </div>
    </div>
  );
}
