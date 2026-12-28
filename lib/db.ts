import { defaultCoupons, type Coupon } from './couponRules';
import { randomUUID } from 'node:crypto';
import { posts as seedPosts } from '@/app/blog/posts';
import type { Article } from './content';
import type { Category } from './types';
import fs from 'fs';
import path from 'path';
import { products as defaultProducts, sampleReviews as defaultReviews, categories } from './data/products';
import { Product, Order, Review } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

import { defaultHeritage, type Heritage } from './heritage';
interface StoreData {
  heritage: Heritage;
  coupons: Coupon[];
  categories: Category[];
  posts: Article[];
  products: Product[];
  orders: Order[];
  reviews: Review[];
  enquiries: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    createdAt: string;
  }>;
  admin?: {
    email: string;
    passwordHash: string;
    updatedAt: string;
  };
}

// Older stores adopt the original records once. Empty arrays represent intentional deletions.
function defaultPosts(): Article[] {
  return seedPosts.map((post) => ({
    ...post,
    id: post.slug,
    sections: post.sections.map(([heading, text]) => [heading, text]),
    published: true,
    seoTitle: '',
    seoDescription: '',
  }));
}
function initialData(): StoreData {
  return {
    coupons: defaultCoupons(),
    categories,
    posts: defaultPosts(),
    heritage: defaultHeritage,
    products: defaultProducts,
    orders: [
      {
        id: 'ord-101',
        orderNumber: 'GG-ORD-89214',
        items: [
          {
            id: 'item-1',
            productId: defaultProducts[0]?.id || 'gg-01',
            product: defaultProducts[0],
            quantity: 2,
            selectedSize: defaultProducts[0]?.defaultSize || '100g',
            price: defaultProducts[0]?.price || 399,
          },
          {
            id: 'item-2',
            productId: defaultProducts[1]?.id || 'gg-02',
            product: defaultProducts[1],
            quantity: 1,
            selectedSize: defaultProducts[1]?.defaultSize || '250g',
            price: defaultProducts[1]?.price || 749,
          },
        ],
        subtotal: 1547,
        discount: 0,
        shippingFee: 0,
        total: 1547,
        shippingAddress: {
          fullName: 'Priya Deshmukh',
          phone: '9822451120',
          email: 'priya@example.com',
          addressLine1: 'Flat 402, Sai Vihar',
          city: 'Nagpur',
          state: 'Maharashtra',
          pincode: '440010',
        },
        paymentMethod: 'COD',
        paymentStatus: 'PAID',
        orderStatus: 'DELIVERED',
        createdAt: '2026-11-02T10:30:00Z',
        estimatedDelivery: '2026-11-06T10:30:00Z',
      },
      {
        id: 'ord-102',
        orderNumber: 'GG-ORD-89215',
        items: [
          {
            id: 'item-3',
            productId: defaultProducts[2]?.id || 'gg-03',
            product: defaultProducts[2],
            quantity: 1,
            selectedSize: defaultProducts[2]?.defaultSize || 'Collector Suite',
            price: defaultProducts[2]?.price || 1499,
          },
        ],
        subtotal: 1499,
        discount: 150,
        shippingFee: 0,
        total: 1349,
        couponCode: 'CHANDAN10',
        shippingAddress: {
          fullName: 'Amit Saxena',
          phone: '9422118944',
          email: 'amit@example.com',
          addressLine1: 'B-12, Green Avenue',
          city: 'Pune',
          state: 'Maharashtra',
          pincode: '411001',
        },
        paymentMethod: 'UPI',
        paymentStatus: 'PAID',
        orderStatus: 'SHIPPED',
        createdAt: '2026-11-03T09:15:00Z',
        estimatedDelivery: '2026-11-07T09:15:00Z',
      },
    ],
    reviews: defaultReviews,
    enquiries: [],
  };
}

export function getStore(): StoreData {
  if (!fs.existsSync(STORE_FILE)) return initialData();
  // Never replace a malformed store with seed data on the next write.
  const store: StoreData = JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
  store.categories ??= categories.map((c) => ({ ...c }));
  store.posts ??= defaultPosts();
  store.heritage ??= defaultHeritage;
  store.coupons ??= defaultCoupons();
  return store;
}

// Replace the JSON file only after the complete snapshot has been written.
export function saveStore(data: StoreData) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const temp = STORE_FILE + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temp, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(temp, STORE_FILE);
  } finally {
    if (fs.existsSync(temp)) fs.unlinkSync(temp);
  }
}
// Helper methods
export function getProducts() {
  return getStore().products;
}

export function getProductByIdOrSlug(idOrSlug: string) {
  const products = getProducts();
  return products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

export function addProduct(product: Product) {
  const store = getStore();
  store.products.unshift(product);
  saveStore(store);
  return product;
}

export function updateProduct(idOrSlug: string, updates: Partial<Product>) {
  const store = getStore();
  const idx = store.products.findIndex((p) => p.id === idOrSlug || p.slug === idOrSlug);
  if (idx === -1) return null;
  store.products[idx] = { ...store.products[idx], ...updates };
  saveStore(store);
  return store.products[idx];
}

export function deleteProduct(idOrSlug: string) {
  const store = getStore();
  const prevLen = store.products.length;
  store.products = store.products.filter((p) => p.id !== idOrSlug && p.slug !== idOrSlug);
  if (store.products.length === prevLen) return false;
  saveStore(store);
  return true;
}

export function getOrders() {
  return getStore().orders;
}

export function addOrder(order: Order) {
  const store = getStore();
  store.orders.unshift(order);
  saveStore(store);
  return order;
}

export function updateOrderStatus(orderId: string, status: Order['orderStatus']) {
  const store = getStore();
  const order = store.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
  if (order) {
    order.orderStatus = status;
    saveStore(store);
    return order;
  }
  return null;
}

export function getReviews(productId?: string) {
  const store = getStore();
  if (productId) {
    return store.reviews.filter((r) => r.productId === productId);
  }
  return store.reviews;
}

export function addReview(review: Review) {
  const store = getStore();
  store.reviews.unshift(review);
  saveStore(store);
  return review;
}

export function deleteReview(reviewId: string) {
  const store = getStore();
  const prevLen = store.reviews.length;
  store.reviews = store.reviews.filter((r) => r.id !== reviewId);
  if (store.reviews.length === prevLen) return false;
  saveStore(store);
  return true;
}

export function getEnquiries() {
  return getStore().enquiries || [];
}

export function addEnquiry(enquiry: { name: string; email: string; phone: string; message: string }) {
  const store = getStore();
  const newEnquiry = {
    id: `enq-${Date.now()}`,
    ...enquiry,
    createdAt: new Date().toISOString(),
  };
  store.enquiries.unshift(newEnquiry);
  saveStore(store);
  return newEnquiry;
}

export function getAdminAccount() {
  return getStore().admin || null;
}

export function saveAdminAccount(admin: { email: string; passwordHash: string; updatedAt: string }) {
  const store = getStore();
  store.admin = admin;
  saveStore(store);
  return admin;
}
