// ============================
// PEAK Café - Local Database
// ============================

export interface Product {
  id: number;
  category: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  isActive: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "preparing" | "ready" | "delivered" | "cancelled";
  createdAt: string;
  notes?: string;
}

const DEFAULT_CATEGORIES: Category[] = [
  { id: "hot", name: "المشروبات الساخنة", icon: "☕", isActive: true },
  { id: "cold", name: "المشروبات الباردة", icon: "🧊", isActive: true },
  { id: "juice", name: "العصائر الطازجة", icon: "🍊", isActive: true },
  { id: "dessert", name: "الحلويات والمعجنات", icon: "🧁", isActive: true },
  { id: "waffle", name: "الوافل", icon: "🧇", isActive: true },
  { id: "special", name: "العروض المميزة", icon: "⭐", isActive: true },
];

const DEFAULT_PRODUCTS: Product[] = [
  { id: 1, category: "hot", name: "إسبريسو", description: "قهوة مركزة بنكهة غنية وكريما كثيفة", price: 35, image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 2, category: "hot", name: "لاتيه", description: "إسبريسو مع حليب مبخر ورغوة ناعمة", price: 45, image: "https://images.unsplash.com/photo-1570968992193-fd6dc66979e1?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 3, category: "hot", name: "كابتشينو", description: "توازن مثالي بين الإسبريسو والحليب والرغوة", price: 40, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop", badge: "الأكثر مبيعاً", isActive: true, createdAt: new Date().toISOString() },
  { id: 4, category: "hot", name: "موكا", description: "إسبريسو مع شوكولاتة ساخنة وحليب مبخر", price: 50, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 5, category: "hot", name: "تشاي كرك", description: "تشاي هندي بالتوابل والحليب المغلي", price: 25, image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 6, category: "hot", name: "هوت شوكلت", description: "شوكولاتة ساخنة غنية مع كريمة مخفوقة", price: 40, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 7, category: "cold", name: "آيس لاتيه", description: "إسبريسو مثلج مع حليب بارد ورغوة", price: 50, image: "https://images.unsplash.com/photo-1517701604599-bb29b5dd7359?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 8, category: "cold", name: "آيس أمريكانو", description: "إسبريسو مضاف إليه ماء بارد وثلج", price: 40, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 9, category: "cold", name: "فرابتشينو", description: "قهوة مثلجة مخفوقة مع كريمة وصوص", price: 55, image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&h=300&fit=crop", badge: "جديد", isActive: true, createdAt: new Date().toISOString() },
  { id: 10, category: "cold", name: "موكا مثلج", description: "شوكولاتة وقهوة مثلجة مع كريمة", price: 55, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 11, category: "juice", name: "عصير برتقال طازج", description: "برتقال طازج معصور يدوياً بدون سكر", price: 35, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 12, category: "juice", name: "ليموناضة", description: "ليمون طازج مع نعناع وثلج", price: 30, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 13, category: "juice", name: "موهيتو", description: "ليمون ونعناع وصودا منعشة", price: 35, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop", badge: "مميز", isActive: true, createdAt: new Date().toISOString() },
  { id: 14, category: "juice", name: "عصير مانجو", description: "مانجو طازج مع حليب أو بدون", price: 40, image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 15, category: "dessert", name: "تشيز كيك", description: "كيكة الجبن الكلاسيكية مع صوص التوت", price: 55, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop", badge: "الأكثر مبيعاً", isActive: true, createdAt: new Date().toISOString() },
  { id: 16, category: "dessert", name: "كرواسان شوكولاتة", description: "كرواسان فرنسي هش محشو شوكولاتة", price: 35, image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 17, category: "dessert", name: "تيراميسو", description: "حلوى إيطالية كلاسيكية بالقهوة والمارسكاربوني", price: 60, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 18, category: "dessert", name: "كيكة ريد فيلفت", description: "كيكة حمراء ناعمة مع كريمة الجبن", price: 50, image: "https://images.unsplash.com/photo-1586788680434-30d3246a8d4e?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 19, category: "dessert", name: "دوناتس", description: "دوناتس طرية بأشكال ونكهات متنوعة", price: 25, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 20, category: "dessert", name: "ماكرون", description: "حلوى فرنسية رقيقة بألوان ونكهات مختلفة", price: 45, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 21, category: "waffle", name: "وافل كلاسيك", description: "وافل بلجيكي هش مع صوص الشوكولاتة والفواكه", price: 65, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=300&fit=crop", badge: "الأكثر مبيعاً", isActive: true, createdAt: new Date().toISOString() },
  { id: 22, category: "waffle", name: "وافل Nutella", description: "وافل مع نوتيلا وفواكه طازجة", price: 70, image: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 23, category: "waffle", name: "وافل آيس كريم", description: "وافل ساخن مع آيس كريم فانيليا وصوص", price: 75, image: "https://images.unsplash.com/photo-1626263303608-3b92e4163272?w=400&h=300&fit=crop", badge: "مميز", isActive: true, createdAt: new Date().toISOString() },
  { id: 24, category: "waffle", name: "وافل فراولة", description: "وافل مع فراولة طازجة وكريمة", price: 70, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop", badge: null, isActive: true, createdAt: new Date().toISOString() },
  { id: 25, category: "special", name: "بوكس الحلو", description: "4 قطع حلويات مختارة + مشروب ساخن", price: 100, image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=400&h=300&fit=crop", badge: "عرض خاص", isActive: true, createdAt: new Date().toISOString() },
  { id: 26, category: "special", name: "بوكس الفطار", description: "كرواسان + عصير + قهوة + بيض", price: 85, image: "https://images.unsplash.com/photo-1533089862017-5614ec95e214?w=400&h=300&fit=crop", badge: "عرض خاص", isActive: true, createdAt: new Date().toISOString() },
];

// ============================
// Storage Helpers
// ============================

const STORAGE_KEYS = {
  PRODUCTS: "peak_products",
  CATEGORIES: "peak_categories",
  ORDERS: "peak_orders",
  ADMIN: "peak_admin",
};

function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }
}

initStorage();

function get<T>(key: string): T {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : ([] as unknown as T);
}

function set<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ============================
// Products API
// ============================

export const productsApi = {
  getAll: (): Product[] => get<Product[]>(STORAGE_KEYS.PRODUCTS),

  getByCategory: (categoryId: string): Product[] => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    return products.filter((p) => p.category === categoryId && p.isActive);
  },

  getById: (id: number): Product | undefined => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    return products.find((p) => p.id === id);
  },

  create: (product: Omit<Product, "id" | "createdAt">): Product => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    const newProduct: Product = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    products.push(newProduct);
    set(STORAGE_KEYS.PRODUCTS, products);
    return newProduct;
  },

  update: (id: number, updates: Partial<Product>): Product | null => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...updates };
    set(STORAGE_KEYS.PRODUCTS, products);
    return products[index];
  },

  delete: (id: number): boolean => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;
    set(STORAGE_KEYS.PRODUCTS, filtered);
    return true;
  },

  toggleActive: (id: number): Product | null => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    products[index].isActive = !products[index].isActive;
    set(STORAGE_KEYS.PRODUCTS, products);
    return products[index];
  },

  resetToDefaults: () => {
    set(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    set(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
  },
};

// ============================
// Categories API
// ============================

export const categoriesApi = {
  getAll: (): Category[] => get<Category[]>(STORAGE_KEYS.CATEGORIES),

  create: (category: Omit<Category, "id">): Category => {
    const categories = get<Category[]>(STORAGE_KEYS.CATEGORIES);
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    categories.push(newCategory);
    set(STORAGE_KEYS.CATEGORIES, categories);
    return newCategory;
  },

  update: (id: string, updates: Partial<Category>): Category | null => {
    const categories = get<Category[]>(STORAGE_KEYS.CATEGORIES);
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return null;
    categories[index] = { ...categories[index], ...updates };
    set(STORAGE_KEYS.CATEGORIES, categories);
    return categories[index];
  },

  delete: (id: string): boolean => {
    const categories = get<Category[]>(STORAGE_KEYS.CATEGORIES);
    const filtered = categories.filter((c) => c.id !== id);
    if (filtered.length === categories.length) return false;
    set(STORAGE_KEYS.CATEGORIES, filtered);
    return true;
  },
};

// ============================
// Orders API
// ============================

export const ordersApi = {
  getAll: (): Order[] => get<Order[]>(STORAGE_KEYS.ORDERS),

  create: (order: Omit<Order, "id" | "createdAt">): Order => {
    const orders = get<Order[]>(STORAGE_KEYS.ORDERS);
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    orders.unshift(newOrder);
    set(STORAGE_KEYS.ORDERS, orders);
    return newOrder;
  },

  updateStatus: (id: string, status: Order["status"]): Order | null => {
    const orders = get<Order[]>(STORAGE_KEYS.ORDERS);
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return null;
    orders[index].status = status;
    set(STORAGE_KEYS.ORDERS, orders);
    return orders[index];
  },

  delete: (id: string): boolean => {
    const orders = get<Order[]>(STORAGE_KEYS.ORDERS);
    const filtered = orders.filter((o) => o.id !== id);
    if (filtered.length === orders.length) return false;
    set(STORAGE_KEYS.ORDERS, filtered);
    return true;
  },

  getStats: () => {
    const orders = get<Order[]>(STORAGE_KEYS.ORDERS);
    const totalRevenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);
    const pending = orders.filter((o) => o.status === "pending").length;
    const preparing = orders.filter((o) => o.status === "preparing").length;
    const ready = orders.filter((o) => o.status === "ready").length;
    const delivered = orders.filter((o) => o.status === "delivered").length;
    const cancelled = orders.filter((o) => o.status === "cancelled").length;
    return { totalRevenue, pending, preparing, ready, delivered, cancelled, total: orders.length };
  },
};

// ============================
// Admin Auth
// ============================

export const adminApi = {
  login: (username: string, password: string): boolean => {
    if (username === "admin" && password === "peak2024") {
      localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify({ loggedIn: true, timestamp: Date.now() }));
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.ADMIN);
  },

  isLoggedIn: (): boolean => {
    const data = localStorage.getItem(STORAGE_KEYS.ADMIN);
    if (!data) return false;
    const session = JSON.parse(data);
    // Session expires after 24 hours
    if (Date.now() - session.timestamp > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(STORAGE_KEYS.ADMIN);
      return false;
    }
    return session.loggedIn === true;
  },
};

// ============================
// Dashboard Stats
// ============================

export const dashboardApi = {
  getStats: () => {
    const products = get<Product[]>(STORAGE_KEYS.PRODUCTS);
    const categories = get<Category[]>(STORAGE_KEYS.CATEGORIES);
    const orders = get<Order[]>(STORAGE_KEYS.ORDERS);
    const orderStats = ordersApi.getStats();

    return {
      totalProducts: products.length,
      activeProducts: products.filter((p) => p.isActive).length,
      totalCategories: categories.length,
      totalOrders: orders.length,
      totalRevenue: orderStats.totalRevenue,
      pendingOrders: orderStats.pending,
      preparingOrders: orderStats.preparing,
      readyOrders: orderStats.ready,
      deliveredOrders: orderStats.delivered,
    };
  },
};
