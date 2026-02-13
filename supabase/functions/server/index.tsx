import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Create storage bucket on startup
async function initStorage() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketName = 'make-e9abba8b-products';
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, { public: false });
      console.log(`Created bucket: ${bucketName}`);
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

initStorage();

// Initialize sample data
async function initSampleData() {
  try {
    // Check if data already exists
    const existingProducts = await kv.getByPrefix('product:');
    if (existingProducts.length > 0) {
      console.log('Sample data already exists, skipping initialization');
      return;
    }

    console.log('Initializing sample data...');

    // Create categories
    const categories = [
      { id: 'cat-1', name: 'Bánh kẹo', slug: 'banh-keo' },
      { id: 'cat-2', name: 'Snack', slug: 'snack' },
      { id: 'cat-3', name: 'Đồ uống', slug: 'do-uong' },
      { id: 'cat-4', name: 'Hạt dinh dưỡng', slug: 'hat-dinh-duong' },
      { id: 'cat-5', name: 'Kẹo dẻo', slug: 'keo-deo' },
    ];

    for (const cat of categories) {
      await kv.set(`category:${cat.id}`, cat);
    }

    // Create sample products
    const products = [
      {
        id: 'prod-1',
        name: 'Kẹo Socola Nhập Khẩu',
        price: 45000,
        image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=800&h=600&fit=crop',
        category: 'banh-keo',
        description: 'Kẹo socola cao cấp nhập khẩu từ Châu Âu, vị ngọt ngào tan chảy',
        stock: 100,
        rating: 4.8,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-2',
        name: 'Bánh Quy Bơ Sữa',
        price: 35000,
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
        category: 'banh-keo',
        description: 'Bánh quy bơ sữa thơm ngon, giòn tan, hương vị truyền thống',
        stock: 150,
        rating: 4.6,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-3',
        name: 'Snack Khoai Tây Vị BBQ',
        price: 25000,
        image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800&h=600&fit=crop',
        category: 'snack',
        description: 'Snack khoai tây giòn rụm với vị BBQ đậm đà hấp dẫn',
        stock: 200,
        rating: 4.7,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-4',
        name: 'Nước Ép Trái Cây',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&h=600&fit=crop',
        category: 'do-uong',
        description: 'Nước ép trái cây tươi mát, bổ dưỡng, không chất bảo quản',
        stock: 80,
        rating: 4.9,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-5',
        name: 'Hạt Hạnh Nhân Rang',
        price: 85000,
        image: 'https://images.unsplash.com/photo-1508736793122-f516e3ba5569?w=800&h=600&fit=crop',
        category: 'hat-dinh-duong',
        description: 'Hạt hạnh nhân rang giòn, giàu dinh dưỡng, tốt cho sức khỏe',
        stock: 60,
        rating: 4.8,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-6',
        name: 'Kẹo Dẻo Trái Cây',
        price: 30000,
        image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=800&h=600&fit=crop',
        category: 'keo-deo',
        description: 'Kẹo dẻo nhiều vị trái cây, mềm mại, dễ ăn cho mọi lứa tuổi',
        stock: 120,
        rating: 4.5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-7',
        name: 'Bánh Bông Lan Trứng Muối',
        price: 55000,
        image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&h=600&fit=crop',
        category: 'banh-keo',
        description: 'Bánh bông lan mềm mịn với nhân trứng muối béo ngậy',
        stock: 50,
        rating: 4.9,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'prod-8',
        name: 'Snack Rong Biển Giòn',
        price: 20000,
        image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&h=600&fit=crop',
        category: 'snack',
        description: 'Snack rong biển giòn tan, ít calo, thích hợp cho người ăn kiêng',
        stock: 150,
        rating: 4.4,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    for (const product of products) {
      await kv.set(`product:${product.id}`, product);
    }

    // Create demo admin user
    try {
      const { data: existingAdmin } = await supabase.auth.admin.listUsers();
      const adminExists = existingAdmin.users.some(u => u.email === 'admin@snackshop.com');
      
      if (!adminExists) {
        await supabase.auth.admin.createUser({
          email: 'admin@snackshop.com',
          password: 'admin123',
          user_metadata: { name: 'Admin', role: 'admin' },
          email_confirm: true
        });
        console.log('Created admin user: admin@snackshop.com / admin123');
      }

      const userExists = existingAdmin.users.some(u => u.email === 'user@snackshop.com');
      if (!userExists) {
        await supabase.auth.admin.createUser({
          email: 'user@snackshop.com',
          password: 'user123',
          user_metadata: { name: 'Nguyễn Văn A', role: 'user' },
          email_confirm: true
        });
        console.log('Created demo user: user@snackshop.com / user123');
      }
    } catch (error) {
      console.error('Error creating demo users:', error);
    }

    console.log('Sample data initialized successfully!');
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
}

initSampleData();

// Health check endpoint
app.get("/make-server-e9abba8b/health", (c) => {
  return c.json({ status: "ok" });
});

// ==================== AUTH ROUTES ====================

// Sign up
app.post("/make-server-e9abba8b/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: 'user' },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.error('Sign up error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ user: data.user });
  } catch (error) {
    console.error('Sign up error:', error);
    return c.json({ error: 'Sign up failed' }, 500);
  }
});

// Get current user
app.get("/make-server-e9abba8b/user", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'No token provided' }, 401);
    }
    
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    return c.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    return c.json({ error: 'Failed to get user' }, 500);
  }
});

// ==================== PRODUCTS ROUTES ====================

// Get all products with filtering
app.get("/make-server-e9abba8b/products", async (c) => {
  try {
    const category = c.req.query('category');
    const search = c.req.query('search');
    const sort = c.req.query('sort') || 'createdAt';
    
    const allProducts = await kv.getByPrefix('product:');
    let products = allProducts.map(p => p.value);
    
    // Filter by category
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    }
    
    // Search
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) || 
        p.description.toLowerCase().includes(searchLower)
      );
    }
    
    // Sort
    if (sort === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    
    return c.json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    return c.json({ error: 'Failed to get products' }, 500);
  }
});

// Get single product
app.get("/make-server-e9abba8b/products/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const product = await kv.get(`product:${id}`);
    
    if (!product) {
      return c.json({ error: 'Product not found' }, 404);
    }
    
    return c.json({ product });
  } catch (error) {
    console.error('Get product error:', error);
    return c.json({ error: 'Failed to get product' }, 500);
  }
});

// Create product (Admin only)
app.post("/make-server-e9abba8b/products", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user || user.user_metadata?.role !== 'admin') {
      return c.json({ error: 'Unauthorized - Admin only' }, 401);
    }
    
    const productData = await c.req.json();
    const id = crypto.randomUUID();
    const product = {
      ...productData,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`product:${id}`, product);
    return c.json({ product });
  } catch (error) {
    console.error('Create product error:', error);
    return c.json({ error: 'Failed to create product' }, 500);
  }
});

// Update product (Admin only)
app.put("/make-server-e9abba8b/products/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user || user.user_metadata?.role !== 'admin') {
      return c.json({ error: 'Unauthorized - Admin only' }, 401);
    }
    
    const id = c.req.param('id');
    const existing = await kv.get(`product:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Product not found' }, 404);
    }
    
    const updates = await c.req.json();
    const product = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`product:${id}`, product);
    return c.json({ product });
  } catch (error) {
    console.error('Update product error:', error);
    return c.json({ error: 'Failed to update product' }, 500);
  }
});

// Delete product (Admin only)
app.delete("/make-server-e9abba8b/products/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user || user.user_metadata?.role !== 'admin') {
      return c.json({ error: 'Unauthorized - Admin only' }, 401);
    }
    
    const id = c.req.param('id');
    await kv.del(`product:${id}`);
    
    return c.json({ success: true });
  } catch (error) {
    console.error('Delete product error:', error);
    return c.json({ error: 'Failed to delete product' }, 500);
  }
});

// ==================== CATEGORIES ROUTES ====================

app.get("/make-server-e9abba8b/categories", async (c) => {
  try {
    const categories = await kv.getByPrefix('category:');
    return c.json({ categories: categories.map(c => c.value) });
  } catch (error) {
    console.error('Get categories error:', error);
    return c.json({ error: 'Failed to get categories' }, 500);
  }
});

app.post("/make-server-e9abba8b/categories", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user || user.user_metadata?.role !== 'admin') {
      return c.json({ error: 'Unauthorized - Admin only' }, 401);
    }
    
    const categoryData = await c.req.json();
    const id = crypto.randomUUID();
    const category = { ...categoryData, id };
    
    await kv.set(`category:${id}`, category);
    return c.json({ category });
  } catch (error) {
    console.error('Create category error:', error);
    return c.json({ error: 'Failed to create category' }, 500);
  }
});

// ==================== ORDERS ROUTES ====================

// Get user's orders
app.get("/make-server-e9abba8b/orders", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const allOrders = await kv.getByPrefix('order:');
    let orders = allOrders.map(o => o.value);
    
    // Admin sees all orders, users see only their own
    if (user.user_metadata?.role !== 'admin') {
      orders = orders.filter(o => o.userId === user.id);
    }
    
    // Sort by date
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return c.json({ orders });
  } catch (error) {
    console.error('Get orders error:', error);
    return c.json({ error: 'Failed to get orders' }, 500);
  }
});

// Create order
app.post("/make-server-e9abba8b/orders", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const orderData = await c.req.json();
    const id = crypto.randomUUID();
    const order = {
      ...orderData,
      id,
      userId: user.id,
      userEmail: user.email,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`order:${id}`, order);
    return c.json({ order });
  } catch (error) {
    console.error('Create order error:', error);
    return c.json({ error: 'Failed to create order' }, 500);
  }
});

// Update order status (Admin only)
app.put("/make-server-e9abba8b/orders/:id/status", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user || user.user_metadata?.role !== 'admin') {
      return c.json({ error: 'Unauthorized - Admin only' }, 401);
    }
    
    const id = c.req.param('id');
    const { status } = await c.req.json();
    const existing = await kv.get(`order:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Order not found' }, 404);
    }
    
    const order = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`order:${id}`, order);
    return c.json({ order });
  } catch (error) {
    console.error('Update order status error:', error);
    return c.json({ error: 'Failed to update order status' }, 500);
  }
});

// ==================== REVIEWS ROUTES ====================

// Get reviews for a product
app.get("/make-server-e9abba8b/products/:productId/reviews", async (c) => {
  try {
    const productId = c.req.param('productId');
    const allReviews = await kv.getByPrefix('review:');
    const reviews = allReviews
      .map(r => r.value)
      .filter(r => r.productId === productId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return c.json({ reviews });
  } catch (error) {
    console.error('Get reviews error:', error);
    return c.json({ error: 'Failed to get reviews' }, 500);
  }
});

// Create review
app.post("/make-server-e9abba8b/reviews", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const reviewData = await c.req.json();
    const id = crypto.randomUUID();
    const review = {
      ...reviewData,
      id,
      userId: user.id,
      userName: user.user_metadata?.name || user.email,
      createdAt: new Date().toISOString(),
    };
    
    await kv.set(`review:${id}`, review);
    return c.json({ review });
  } catch (error) {
    console.error('Create review error:', error);
    return c.json({ error: 'Failed to create review' }, 500);
  }
});

// ==================== STATS ROUTES (Admin only) ====================

app.get("/make-server-e9abba8b/stats", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user || user.user_metadata?.role !== 'admin') {
      return c.json({ error: 'Unauthorized - Admin only' }, 401);
    }
    
    const products = await kv.getByPrefix('product:');
    const orders = await kv.getByPrefix('order:');
    const reviews = await kv.getByPrefix('review:');
    
    const orderValues = orders.map(o => o.value);
    const totalRevenue = orderValues.reduce((sum, o) => sum + (o.total || 0), 0);
    
    // Order stats by status
    const ordersByStatus = {
      pending: orderValues.filter(o => o.status === 'pending').length,
      approved: orderValues.filter(o => o.status === 'approved').length,
      rejected: orderValues.filter(o => o.status === 'rejected').length,
    };
    
    // Revenue by month (last 6 months)
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const revenueByMonth = {};
    
    orderValues.forEach(order => {
      const orderDate = new Date(order.createdAt);
      if (orderDate >= sixMonthsAgo) {
        const monthKey = orderDate.toLocaleDateString('vi-VN', { year: 'numeric', month: 'short' });
        revenueByMonth[monthKey] = (revenueByMonth[monthKey] || 0) + (order.total || 0);
      }
    });
    
    const stats = {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalReviews: reviews.length,
      totalRevenue,
      ordersByStatus,
      revenueByMonth: Object.entries(revenueByMonth).map(([month, revenue]) => ({
        month,
        revenue
      })),
    };
    
    return c.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    return c.json({ error: 'Failed to get stats' }, 500);
  }
});

Deno.serve(app.fetch);