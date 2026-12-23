const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data', 'store.json');

function readStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error reading store file:', err);
  }
  return { products: [], orders: [], reviews: [], enquiries: [] };
}

function writeStore(data) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing store file:', err);
  }
}

// 0. Root Endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Green Gold Organics Node.js Backend API',
    status: 'online',
    storefrontUrl: 'http://localhost:3000',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      categories: '/api/categories',
      orders: '/api/orders',
      coupons: '/api/coupons',
      reviews: '/api/reviews',
      contact: '/api/contact',
    },
  });
});

// 1. Health Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    server: 'Green Gold Organics Node.js Express Backend',
    location: 'Mysore & Nagpur - Pure Sandalwood & Forest Organics',
    timestamp: new Date().toISOString(),
  });
});

// 2. Products Catalog
app.get('/api/products', (req, res) => {
  const store = readStore();
  const { category, search, sort } = req.query;
  let results = [...store.products];

  if (category && category !== 'all') {
    results = results.filter((p) => p.categorySlug === category || p.category.toLowerCase().includes(category.toLowerCase()));
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
    );
  }

  if (sort === 'price-low') results.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') results.sort((a, b) => b.price - a.price);
  if (sort === 'rating') results.sort((a, b) => b.rating - a.rating);

  res.json({ success: true, count: results.length, products: results });
});

// 3. Single Product
app.get('/api/products/:id', (req, res) => {
  const store = readStore();
  const product = store.products.find((p) => p.id === req.params.id || p.slug === req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, product });
});

// 4. Categories
app.get('/api/categories', (req, res) => {
  const categories = [
    { id: 'cat-1', name: 'Herbal Gels & Creams', slug: 'herbal-gels', itemCount: 4 },
    { id: 'cat-2', name: 'Ayurvedic Skincare', slug: 'skincare', itemCount: 4 },
    { id: 'cat-3', name: 'Haircare & Henna', slug: 'haircare', itemCount: 4 },
    { id: 'cat-4', name: 'Healthcare & Juices', slug: 'healthcare-juices', itemCount: 2 },
    { id: 'cat-5', name: 'Pain Relief & Wellness', slug: 'pain-relief', itemCount: 1 },
    { id: 'cat-6', name: 'Combos & Facial Kits', slug: 'combos-kits', itemCount: 1 },
  ];
  res.json({ success: true, categories });
});

// 5. Orders - List & Create
app.get('/api/orders', (req, res) => {
  const store = readStore();
  res.json({ success: true, count: store.orders.length, orders: store.orders });
});

app.post('/api/orders', (req, res) => {
  const { items, subtotal, discount, shippingFee, total, shippingAddress, paymentMethod, couponCode } = req.body;
  if (!items || !items.length || !shippingAddress) {
    return res.status(400).json({ success: false, message: 'Invalid order information' });
  }

  const orderNumber = `IH-ORD-${Date.now().toString().slice(-6)}`;
  const order = {
    id: `ord-${Date.now()}`,
    orderNumber,
    items,
    subtotal: subtotal || total,
    discount: discount || 0,
    shippingFee: shippingFee || 0,
    total,
    couponCode: couponCode || null,
    shippingAddress,
    paymentMethod: paymentMethod || 'COD',
    paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID',
    orderStatus: 'PLACED',
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
  };

  const store = readStore();
  store.orders.unshift(order);
  writeStore(store);

  res.status(201).json({ success: true, message: 'Order created successfully', order });
});

app.patch('/api/orders/:id', (req, res) => {
  const { status } = req.body;
  const store = readStore();
  const order = store.orders.find((o) => o.id === req.params.id || o.orderNumber === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  order.orderStatus = status;
  writeStore(store);
  res.json({ success: true, message: `Status updated to ${status}`, order });
});

// 6. Coupons
function handleCoupon(code, subtotal, res) {
  const clean = (code || '').trim().toUpperCase();

  if (clean === 'CHANDAN10' || clean === 'GOLD10' || clean === 'AYUR10') {
    return res.json({
      success: true,
      code: clean,
      discountAmount: Math.round(subtotal * 0.1),
      message: '10% Sacred Sandalwood discount applied',
    });
  }
  if ((clean === 'GOLD20' || clean === 'HERBAL20') && subtotal >= 1000) {
    return res.json({
      success: true,
      code: clean,
      discountAmount: Math.round(subtotal * 0.2),
      message: '20% Royal Sanctuary discount applied',
    });
  }
  if (clean === 'FIRST50' && subtotal >= 300) {
    return res.json({
      success: true,
      code: 'FIRST50',
      discountAmount: 50,
      message: '₹50 Flat discount applied',
    });
  }
  res.status(400).json({ success: false, message: 'Invalid or expired promo code' });
}

app.get('/api/coupons', (req, res) => {
  const { code, subtotal = 0 } = req.query;
  handleCoupon(code, parseFloat(subtotal) || 0, res);
});

app.post('/api/coupons', (req, res) => {
  const { code, subtotal = 0 } = req.body;
  handleCoupon(code, subtotal, res);
});

// 7. Reviews
app.get('/api/reviews', (req, res) => {
  const store = readStore();
  const { productId } = req.query;
  const list = productId ? store.reviews.filter((r) => r.productId === productId) : store.reviews;
  res.json({ success: true, count: list.length, reviews: list });
});

app.post('/api/reviews', (req, res) => {
  const { productId, userName, rating, comment } = req.body;
  if (!userName || !comment) {
    return res.status(400).json({ success: false, message: 'Name and comment are required' });
  }

  const review = {
    id: `rev-${Date.now()}`,
    productId: productId || 'ih-001',
    userName,
    rating: Number(rating) || 5,
    comment,
    date: new Date().toISOString().split('T')[0],
    verified: true,
  };

  const store = readStore();
  store.reviews.unshift(review);
  writeStore(store);

  res.status(201).json({ success: true, message: 'Review added', review });
});

// 8. Contact Enquiries
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Incomplete enquiry form' });
  }

  const enquiry = {
    id: `enq-${Date.now()}`,
    name,
    email,
    phone: phone || '',
    message,
    createdAt: new Date().toISOString(),
  };

  const store = readStore();
  if (!store.enquiries) store.enquiries = [];
  store.enquiries.unshift(enquiry);
  writeStore(store);

  res.status(201).json({ success: true, message: 'Enquiry received by Green Gold Organics concierge team' });
});

app.listen(PORT, () => {
  console.log(`[Green Gold Organics] Node.js Dedicated API Server running on port ${PORT}`);
});
