'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { categories } from '@/lib/data/products';
import { Product, Order, Review } from '@/lib/types';
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Shield,
  Search,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  MessageSquare,
  Star,
  Tag,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

const emptyProductForm = {
  name: '',
  category: 'Sandalwood & Chandan',
  price: 499,
  originalPrice: 649,
  defaultSize: '100g',
  image: '/images/products/chandan-pouch.jpg',
  shortDescription: '',
  inStock: true,
  featured: false,
};

const statusBadgeClasses: Record<string, string> = {
  PLACED: 'bg-amber-100 text-amber-900 border-amber-300',
  PROCESSING: 'bg-blue-100 text-blue-900 border-blue-300',
  SHIPPED: 'bg-indigo-100 text-indigo-900 border-indigo-300',
  DELIVERED: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  CANCELLED: 'bg-rose-100 text-rose-900 border-rose-300',
};

export default function AdminPage() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [enquiriesList, setEnquiriesList] = useState<Enquiry[]>([]);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'community' | 'promos'>('orders');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');

  // Modals
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [savingProduct, setSavingProduct] = useState(false);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchAllAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [ordersRes, productsRes, enquiriesRes, reviewsRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/products'),
        fetch('/api/contact'),
        fetch('/api/reviews'),
      ]);

      const [ordersData, productsData, enquiriesData, reviewsData] = await Promise.all([
        ordersRes.json(),
        productsRes.json(),
        enquiriesRes.json(),
        reviewsRes.json(),
      ]);

      if (ordersData.success) setOrdersList(ordersData.orders || []);
      if (productsData.success) setProductList(productsData.products || []);
      if (enquiriesData.success) setEnquiriesList(enquiriesData.enquiries || []);
      if (reviewsData.success) setReviewsList(reviewsData.reviews || []);
    } catch (e) {
      console.error('Failed to load admin data:', e);
      showToast('error', 'Failed to refresh dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllAdminData();
  }, [fetchAllAdminData]);

  // Live KPIs computed directly from store data
  const totalRevenue = ordersList.reduce((acc, o) => acc + (o.total || 0), 0);
  const totalOrdersCount = ordersList.length;
  const pendingOrdersCount = ordersList.filter(
    (o) => o.orderStatus === 'PLACED' || o.orderStatus === 'PROCESSING'
  ).length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const inStockCount = productList.filter((p) => p.inStock).length;

  // Order status update (persisted)
  const handleUpdateOrderStatus = async (orderId: string, newStatus: Order['orderStatus']) => {
    setOrdersList((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o))
    );
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('success', `Order updated to ${newStatus}`);
      } else {
        showToast('error', data.message || 'Could not update order');
      }
    } catch {
      showToast('error', 'Network error updating order');
    }
  };

  // Toggle stock (persisted)
  const handleToggleStock = async (product: Product) => {
    const nextStock = !product.inStock;
    setProductList((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, inStock: nextStock } : p))
    );
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inStock: nextStock }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('success', `${product.name} marked ${nextStock ? 'In Stock' : 'Out of Stock'}`);
      } else {
        showToast('error', data.message || 'Failed to update stock');
      }
    } catch {
      showToast('error', 'Network error updating stock');
    }
  };

  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm(emptyProductForm);
    setProductModalOpen(true);
  };

  const openEditProductModal = (p: Product) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      category: p.category,
      price: p.price,
      originalPrice: p.originalPrice,
      defaultSize: p.defaultSize,
      image: p.image,
      shortDescription: p.shortDescription,
      inStock: p.inStock,
      featured: Boolean(p.featured),
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const matchedCat = categories.find((c) => c.name === productForm.category);
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice),
        categorySlug: matchedCat?.slug || 'sandalwood-chandan',
      };

      const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success && data.product) {
        if (editingProductId) {
          setProductList((prev) =>
            prev.map((p) => (p.id === editingProductId ? data.product : p))
          );
          showToast('success', 'Product updated & saved');
        } else {
          setProductList((prev) => [data.product, ...prev]);
          showToast('success', 'New product added to catalog');
        }
        setProductModalOpen(false);
      } else {
        showToast('error', data.message || 'Failed to save product');
      }
    } catch {
      showToast('error', 'Failed to save product');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}" from store catalog?`)) return;
    try {
      const res = await fetch(`/api/products/${product.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProductList((prev) => prev.filter((p) => p.id !== product.id));
        showToast('success', 'Product deleted');
      } else {
        showToast('error', data.message || 'Failed to delete product');
      }
    } catch {
      showToast('error', 'Network error deleting product');
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      const res = await fetch(`/api/reviews?id=${encodeURIComponent(reviewId)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setReviewsList((prev) => prev.filter((r) => r.id !== reviewId));
        showToast('success', 'Review removed');
      }
    } catch {
      showToast('error', 'Failed to delete review');
    }
  };

  const filteredOrders = ordersList.filter((o) => {
    const matchesStatus = orderStatusFilter === 'ALL' || o.orderStatus === orderStatusFilter;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      o.orderNumber.toLowerCase().includes(q) ||
      o.shippingAddress?.fullName?.toLowerCase().includes(q) ||
      o.shippingAddress?.city?.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const filteredProducts = productList.filter((p) => {
    const q = searchTerm.toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-24 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl border text-xs font-bold ${
            toast.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
              : 'bg-rose-50 text-rose-900 border-rose-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-amber-200 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-600 text-white shadow-xs">
              <Shield className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Store Management Portal
            </span>
          </div>
          <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            Green Gold Organics Admin
          </h1>
          <p className="text-xs text-stone-600 mt-0.5">
            Live order fulfillment, persistent catalog CRUD, customer enquiries, and promo insights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={fetchAllAdminData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-stone-700 bg-white hover:bg-amber-50 rounded-xl border border-amber-200 shadow-xs transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={openAddProductModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
          <Link
            href="/products"
            className="px-4 py-2 text-xs font-bold text-amber-900 bg-amber-100 rounded-xl hover:bg-amber-200 border border-amber-300 transition-colors"
          >
            Live Storefront &rarr;
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="p-5 rounded-2xl bg-white border border-amber-200/90 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Recorded Sales Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full inline-block border border-emerald-200">
            Synced with store.json
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-amber-200/90 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-amber-600" />
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            {totalOrdersCount}
          </p>
          <span className="text-[11px] text-amber-900 font-semibold bg-amber-50 px-2.5 py-0.5 rounded-full inline-block border border-amber-200">
            {pendingOrdersCount} awaiting dispatch
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-amber-200/90 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Average Order Value</span>
            <Package className="w-4 h-4 text-amber-700" />
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            ₹{avgOrderValue.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-stone-500">Free shipping threshold: ₹500</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-amber-200/90 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Catalog &amp; Enquiries</span>
            <MessageSquare className="w-4 h-4 text-amber-600" />
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            {inStockCount}/{productList.length}
          </p>
          <span className="text-[11px] text-stone-600">
            In-stock products • {enquiriesList.length} enquiries
          </span>
        </div>
      </div>

      {/* Navigation Tabs & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-amber-200 shadow-xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {[
            { id: 'orders', label: `Orders (${ordersList.length})` },
            { id: 'products', label: `Products (${productList.length})` },
            { id: 'community', label: `Enquiries & Reviews (${enquiriesList.length + reviewsList.length})` },
            { id: 'promos', label: 'Coupons & Promos' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-amber-50 hover:text-amber-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'orders' && (
            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-amber-200 bg-amber-50/50 text-xs font-semibold text-stone-800 focus:outline-none focus:border-amber-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="PLACED">PLACED</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          )}
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                activeTab === 'orders'
                  ? 'Search order # or customer...'
                  : 'Search product or category...'
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-amber-200 bg-amber-50/30 text-xs text-stone-900 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-amber-200 shadow-sm overflow-hidden">
          {filteredOrders.length === 0 ? (
            <div className="p-10 text-center text-sm text-stone-500">
              No orders match your filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-amber-50/80 border-b border-amber-200 text-[11px] font-bold uppercase tracking-wider text-amber-950">
                    <th className="py-3.5 px-4">Order #</th>
                    <th className="py-3.5 px-4">Customer</th>
                    <th className="py-3.5 px-4 hidden md:table-cell">Items</th>
                    <th className="py-3.5 px-4">Total</th>
                    <th className="py-3.5 px-4">Payment</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100 text-xs">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-amber-50/30 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-stone-900">
                        {order.orderNumber}
                        <span className="block text-[10px] font-sans font-normal text-stone-500">
                          {order.createdAt ? order.createdAt.split('T')[0] : ''}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-stone-900">{order.shippingAddress?.fullName}</p>
                        <p className="text-[11px] text-stone-500">
                          {order.shippingAddress?.city} • {order.shippingAddress?.phone}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 hidden md:table-cell text-stone-600 max-w-xs truncate">
                        {order.items
                          ?.map((i) => `${i.product?.name || 'Item'} (${i.quantity})`)
                          .join(', ')}
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-stone-900">
                        ₹{order.total}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-semibold text-[11px]">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={order.orderStatus}
                          onChange={(e) =>
                            handleUpdateOrderStatus(
                              order.id,
                              e.target.value as Order['orderStatus']
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold focus:outline-none ${
                            statusBadgeClasses[order.orderStatus] || 'bg-stone-100 text-stone-800'
                          }`}
                        >
                          <option value="PLACED">PLACED</option>
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 font-semibold border border-amber-200 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PRODUCTS CRUD */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-2xl border border-amber-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-amber-50/80 border-b border-amber-200 text-[11px] font-bold uppercase tracking-wider text-amber-950">
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100 text-xs">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-amber-50/30 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-11 h-11 rounded-lg object-cover border border-amber-200 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-stone-900 truncate max-w-[200px] sm:max-w-xs">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-stone-500">{p.defaultSize}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 hidden sm:table-cell text-stone-600">
                      {p.category}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-extrabold text-stone-900">₹{p.price}</span>
                      {p.originalPrice > p.price && (
                        <span className="ml-1.5 text-[11px] text-stone-400 line-through">
                          ₹{p.originalPrice}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleStock(p)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                          p.inStock
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100'
                        }`}
                      >
                        {p.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditProductModal(p)}
                          className="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors"
                          title="Edit Product"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p)}
                          className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ENQUIRIES & REVIEWS */}
      {activeTab === 'community' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Customer Enquiries */}
          <div className="bg-white rounded-2xl border border-amber-200 p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-600" />
              Customer Enquiries ({enquiriesList.length})
            </h2>
            {enquiriesList.length === 0 ? (
              <p className="text-xs text-stone-500 py-6 text-center">
                No contact enquiries submitted yet.
              </p>
            ) : (
              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                {enquiriesList.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-stone-900">{enq.name}</p>
                      <span className="text-[10px] text-stone-500">
                        {enq.createdAt ? enq.createdAt.split('T')[0] : ''}
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-900 font-medium">
                      {enq.email} {enq.phone ? `• ${enq.phone}` : ''}
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed">{enq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Reviews Moderation */}
          <div className="bg-white rounded-2xl border border-amber-200 p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              Verified Reviews ({reviewsList.length})
            </h2>
            {reviewsList.length === 0 ? (
              <p className="text-xs text-stone-500 py-6 text-center">No reviews found.</p>
            ) : (
              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                {reviewsList.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl bg-stone-50 border border-amber-100 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-stone-900">{rev.userName}</span>
                        <span className="text-[11px] font-bold text-amber-600">
                          ★ {rev.rating}/5
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 italic">&ldquo;{rev.comment}&rdquo;</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteReview(rev.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors flex-shrink-0"
                      title="Delete Review"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: PROMOS & COUPONS */}
      {activeTab === 'promos' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              code: 'CHANDAN10',
              discount: '10% OFF',
              desc: 'Sacred Sandalwood Storewide Launch Offer (also works as GOLD10 / AYUR10)',
            },
            {
              code: 'GOLD20',
              discount: '20% OFF',
              desc: 'Royal Collector VIP Offer on Luxury Drawer Boxes & Bundles',
            },
            {
              code: 'FIRST50',
              discount: '₹50 OFF',
              desc: 'Flat ₹50 instant discount on first order above ₹300',
            },
          ].map((promo) => (
            <div
              key={promo.code}
              className="p-6 rounded-2xl bg-white border-2 border-amber-200 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 font-mono text-xs font-extrabold border border-amber-300">
                  <Tag className="w-3.5 h-3.5 text-amber-700" />
                  {promo.code}
                </span>
                <span className="text-sm font-extrabold text-emerald-700">{promo.discount}</span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">{promo.desc}</p>
              <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Active in /api/coupons
              </span>
            </div>
          ))}
        </div>
      )}

      {/* ORDER DETAIL MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl border border-amber-300 max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
              <div>
                <span className="text-[11px] font-mono text-amber-800 font-bold">
                  {selectedOrder.orderNumber}
                </span>
                <h3 className="font-serif text-xl font-extrabold text-stone-900">
                  Order Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg hover:bg-amber-50 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs bg-amber-50/60 p-4 rounded-2xl border border-amber-200">
              <p className="font-bold text-stone-900">{selectedOrder.shippingAddress?.fullName}</p>
              <p className="text-stone-700">
                {selectedOrder.shippingAddress?.addressLine1},{' '}
                {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} -{' '}
                {selectedOrder.shippingAddress?.pincode}
              </p>
              <p className="text-stone-600">
                Phone: {selectedOrder.shippingAddress?.phone} • Email:{' '}
                {selectedOrder.shippingAddress?.email}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Items Ordered
              </p>
              <div className="divide-y divide-amber-100 border border-amber-200 rounded-xl overflow-hidden">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-stone-900">
                        {item.product?.name || item.productId}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        Qty: {item.quantity} • Size: {item.selectedSize}
                      </p>
                    </div>
                    <span className="font-bold text-stone-900">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-amber-100 flex items-center justify-between text-sm font-extrabold text-stone-900">
              <span>Total Paid ({selectedOrder.paymentMethod})</span>
              <span className="font-serif text-xl text-amber-900">₹{selectedOrder.total}</span>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveProduct}
            className="bg-white rounded-3xl border border-amber-300 max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
              <h3 className="font-serif text-xl font-extrabold text-stone-900">
                {editingProductId ? 'Edit Product' : 'Add New Organic Product'}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-amber-50 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                  placeholder="e.g. Pure Mysore Chandan Powder"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Category</label>
                <select
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Default Size</label>
                <input
                  type="text"
                  value={productForm.defaultSize}
                  onChange={(e) => setProductForm({ ...productForm, defaultSize: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                  placeholder="100g / 250g / 15ml"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Selling Price (₹) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={productForm.price}
                  onChange={(e) =>
                    setProductForm({ ...productForm, price: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Original MRP (₹)</label>
                <input
                  type="number"
                  min={1}
                  value={productForm.originalPrice}
                  onChange={(e) =>
                    setProductForm({ ...productForm, originalPrice: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Image Path / URL</label>
                <input
                  type="text"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={productForm.shortDescription}
                  onChange={(e) =>
                    setProductForm({ ...productForm, shortDescription: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <label className="flex items-center gap-2 font-semibold text-stone-800 pt-1">
                <input
                  type="checkbox"
                  checked={productForm.inStock}
                  onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                  className="rounded border-amber-300 text-amber-600"
                />
                In Stock
              </label>

              <label className="flex items-center gap-2 font-semibold text-stone-800 pt-1">
                <input
                  type="checkbox"
                  checked={productForm.featured}
                  onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                  className="rounded border-amber-300 text-amber-600"
                />
                Featured on Home
              </label>
            </div>

            <div className="pt-3 border-t border-amber-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingProduct}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 shadow-md disabled:opacity-60"
              >
                {savingProduct ? 'Saving...' : editingProductId ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
