import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coffee,
  LogOut,
  LayoutDashboard,
  Package,
  List,
  ShoppingCart,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Search,
  X,
  DollarSign,
  AlertCircle,
  Save,
  RotateCcw,
  BarChart3,
} from "lucide-react";
import {
  productsApi,
  categoriesApi,
  ordersApi,
  dashboardApi,
  adminApi,
  type Product,
  type Category,
  type Order,
} from "../db/database";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-orange/10 text-orange",
  preparing: "bg-blue-500/10 text-blue-500",
  ready: "bg-green-500/10 text-green-500",
  delivered: "bg-olive/10 text-olive",
  cancelled: "bg-red-500/10 text-red-500",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "معلق",
  preparing: "قيد التحضير",
  ready: "جاهز",
  delivered: "تم التوصيل",
  cancelled: "ملغي",
};

type Tab = "dashboard" | "products" | "categories" | "orders";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [stats, setStats] = useState(dashboardApi.getStats());
  const [products, setProducts] = useState<Product[]>(productsApi.getAll());
  const [categories, setCategories] = useState<Category[]>(categoriesApi.getAll());
  const [orders, setOrders] = useState<Order[]>(ordersApi.getAll());

  // Product form
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "hot",
    image: "",
    badge: "",
  });

  // Category form
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryForm, setCategoryForm] = useState({ name: "", icon: "☕" });

  // Search
  const [searchQuery, setSearchQuery] = useState("");

  // Order filter
  const [orderFilter, setOrderFilter] = useState<string>("all");

  useEffect(() => {
    if (!adminApi.isLoggedIn()) {
      navigate("/admin");
    }
  }, [navigate]);

  const refreshData = useCallback(() => {
    setStats(dashboardApi.getStats());
    setProducts(productsApi.getAll());
    setCategories(categoriesApi.getAll());
    setOrders(ordersApi.getAll());
  }, []);

  const handleLogout = () => {
    adminApi.logout();
    navigate("/admin");
  };

  // ==================== PRODUCT ACTIONS ====================

  const openProductForm = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setProductForm({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        category: product.category,
        image: product.image,
        badge: product.badge || "",
      });
    } else {
      setEditingProduct(null);
      setProductForm({ name: "", description: "", price: "", category: "hot", image: "", badge: "" });
    }
    setShowProductForm(true);
  };

  const saveProduct = () => {
    if (!productForm.name || !productForm.price) return;

    const data = {
      name: productForm.name,
      description: productForm.description,
      price: Number(productForm.price),
      category: productForm.category,
      image: productForm.image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
      badge: productForm.badge || null,
      isActive: true,
    };

    if (editingProduct) {
      productsApi.update(editingProduct.id, data);
    } else {
      productsApi.create(data);
    }

    setShowProductForm(false);
    refreshData();
  };

  const deleteProduct = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
      productsApi.delete(id);
      refreshData();
    }
  };

  const toggleProduct = (id: number) => {
    productsApi.toggleActive(id);
    refreshData();
  };

  // ==================== CATEGORY ACTIONS ====================

  const openCategoryForm = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setCategoryForm({ name: category.name, icon: category.icon });
    } else {
      setEditingCategory(null);
      setCategoryForm({ name: "", icon: "☕" });
    }
    setShowCategoryForm(true);
  };

  const saveCategory = () => {
    if (!categoryForm.name) return;

    if (editingCategory) {
      categoriesApi.update(editingCategory.id, { ...categoryForm, isActive: true });
    } else {
      categoriesApi.create({ ...categoryForm, isActive: true });
    }

    setShowCategoryForm(false);
    refreshData();
  };

  const deleteCategory = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذه الفئة؟")) {
      categoriesApi.delete(id);
      refreshData();
    }
  };

  // ==================== ORDER ACTIONS ====================

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    ordersApi.updateStatus(id, status);
    refreshData();
  };

  const deleteOrder = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا الطلب؟")) {
      ordersApi.delete(id);
      refreshData();
    }
  };

  const resetDatabase = () => {
    if (confirm("هل أنت متأكد من إعادة تعيين قاعدة البيانات؟ سيتم فقدان جميع التغييرات!")) {
      productsApi.resetToDefaults();
      localStorage.removeItem("peak_orders");
      localStorage.setItem("peak_orders", JSON.stringify([]));
      refreshData();
    }
  };

  // ==================== FILTERED DATA ====================

  const filteredProducts = products.filter(
    (p) =>
      p.name.includes(searchQuery) ||
      p.description.includes(searchQuery) ||
      p.category.includes(searchQuery)
  );

  const filteredOrders =
    orderFilter === "all"
      ? orders
      : orders.filter((o) => o.status === orderFilter);

  // ==================== RENDER ====================

  return (
    <div className="min-h-screen bg-bg" dir="rtl">
      {/* Sidebar */}
      <div className="fixed top-0 right-0 bottom-0 w-64 bg-white border-l border-cream-dark z-40 hidden lg:block">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-olive rounded-xl flex items-center justify-center">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-playfair text-xl font-bold text-text">PEAK</span>
              <p className="text-[10px] text-text-muted -mt-1">لوحة التحكم</p>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { id: "dashboard" as Tab, label: "الرئيسية", icon: LayoutDashboard },
              { id: "products" as Tab, label: "المنتجات", icon: Package },
              { id: "categories" as Tab, label: "الفئات", icon: List },
              { id: "orders" as Tab, label: "الطلبات", icon: ShoppingCart },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? "bg-olive text-white shadow-lg shadow-olive/20"
                    : "text-text-light hover:bg-cream"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-cream-dark">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-cream-dark z-40 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-olive rounded-lg flex items-center justify-center">
            <Coffee className="w-4 h-4 text-white" />
          </div>
          <span className="font-playfair font-bold text-text">PEAK</span>
        </div>
        <button onClick={handleLogout} className="text-red-500 text-sm">
          خروج
        </button>
      </div>

      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-cream-dark z-40 flex justify-around py-2">
        {[
          { id: "dashboard" as Tab, icon: LayoutDashboard },
          { id: "products" as Tab, icon: Package },
          { id: "categories" as Tab, icon: List },
          { id: "orders" as Tab, icon: ShoppingCart },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`p-3 rounded-xl transition-colors ${
              activeTab === item.id ? "bg-olive text-white" : "text-text-muted"
            }`}
          >
            <item.icon className="w-5 h-5" />
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="lg:mr-64 pt-16 lg:pt-0 pb-20 lg:pb-0">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-text">
                {activeTab === "dashboard" && "لوحة التحكم"}
                {activeTab === "products" && "إدارة المنتجات"}
                {activeTab === "categories" && "إدارة الفئات"}
                {activeTab === "orders" && "إدارة الطلبات"}
              </h1>
              <p className="text-text-muted text-sm mt-1">
                {new Date().toLocaleDateString("ar-EG", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div className="flex gap-2">
              {activeTab === "products" && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openProductForm()}
                  className="flex items-center gap-2 bg-olive text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-olive/20"
                >
                  <Plus className="w-4 h-4" />
                  منتج جديد
                </motion.button>
              )}
              {activeTab === "categories" && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openCategoryForm()}
                  className="flex items-center gap-2 bg-olive text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-olive/20"
                >
                  <Plus className="w-4 h-4" />
                  فئة جديدة
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetDatabase}
                className="flex items-center gap-2 bg-cream text-text px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-cream-dark transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                إعادة تعيين
              </motion.button>
            </div>
          </div>

          {/* ==================== DASHBOARD TAB ==================== */}
          {activeTab === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Stats Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "إجمالي المنتجات", value: stats.totalProducts, icon: Package, color: "bg-olive/10 text-olive" },
                  { label: "المنتجات النشطة", value: stats.activeProducts, icon: Eye, color: "bg-green-500/10 text-green-500" },
                  { label: "إجمالي الطلبات", value: stats.totalOrders, icon: ShoppingCart, color: "bg-orange/10 text-orange" },
                  { label: "إجمالي الإيرادات", value: `${stats.totalRevenue} L.E`, icon: DollarSign, color: "bg-golden/10 text-golden" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-6 border border-cream-dark shadow-sm"
                  >
                    <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <p className="text-3xl font-black text-text mb-1">{stat.value}</p>
                    <p className="text-text-muted text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Order Status */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { label: "معلق", value: stats.pendingOrders, color: "border-orange" },
                  { label: "قيد التحضير", value: stats.preparingOrders, color: "border-blue-500" },
                  { label: "جاهز", value: stats.readyOrders, color: "border-green-500" },
                  { label: "تم التوصيل", value: stats.deliveredOrders, color: "border-olive" },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className={`bg-white rounded-2xl p-5 border-2 ${s.color} text-center`}
                  >
                    <p className="text-2xl font-black text-text">{s.value}</p>
                    <p className="text-text-muted text-xs mt-1">{s.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
                <div className="p-6 border-b border-cream-dark flex items-center justify-between">
                  <h3 className="font-bold text-text flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-olive" />
                    آخر الطلبات
                  </h3>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-olive text-sm font-medium hover:underline"
                  >
                    عرض الكل
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-cream/50">
                      <tr>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-text-muted">العميل</th>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-text-muted">المنتجات</th>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-text-muted">الإجمالي</th>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-text-muted">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-b border-cream-dark/50 last:border-0">
                          <td className="px-6 py-4">
                            <p className="font-medium text-text text-sm">{order.customerName || "عميل"}</p>
                            <p className="text-text-muted text-xs" dir="ltr">{order.customerPhone}</p>
                          </td>
                          <td className="px-6 py-4 text-sm text-text-muted">
                            {order.items.length} منتجات
                          </td>
                          <td className="px-6 py-4 font-bold text-olive">{order.total} L.E</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-3 py-1 rounded-lg text-xs font-semibold ${STATUS_COLORS[order.status]}`}>
                              {STATUS_LABELS[order.status]}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {orders.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-6 py-12 text-center text-text-muted">
                            لا توجد طلبات حالياً
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== PRODUCTS TAB ==================== */}
          {activeTab === "products" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن منتج..."
                  className="w-full pr-12 pl-4 py-3 rounded-xl border border-cream-dark bg-white text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                />
              </div>

              {/* Products Grid */}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    className={`bg-white rounded-2xl border overflow-hidden transition-all ${
                      product.isActive ? "border-cream-dark" : "border-red-200 opacity-60"
                    }`}
                  >
                    <div className="relative h-40">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      {product.badge && (
                        <span className="absolute top-3 right-3 bg-orange text-white text-xs font-bold px-2 py-1 rounded-lg">
                          {product.badge}
                        </span>
                      )}
                      <div className="absolute top-3 left-3 flex gap-1">
                        <button
                          onClick={() => openProductForm(product)}
                          className="w-8 h-8 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center text-olive hover:bg-olive hover:text-white transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => toggleProduct(product.id)}
                          className={`w-8 h-8 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center transition-colors ${
                            product.isActive ? "text-green-500 hover:bg-green-500 hover:text-white" : "text-red-500 hover:bg-red-500 hover:text-white"
                          }`}
                        >
                          {product.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="w-8 h-8 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-bold text-text">{product.name}</h4>
                        <span className="text-olive font-bold">{product.price} L.E</span>
                      </div>
                      <p className="text-text-muted text-xs mb-2 line-clamp-2">{product.description}</p>
                      <span className="text-xs text-text-muted bg-cream px-2 py-1 rounded-lg">
                        {categories.find((c) => c.id === product.category)?.name || product.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <AlertCircle className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-muted">لا توجد منتجات مطابقة للبحث</p>
                </div>
              )}
            </motion.div>
          )}

          {/* ==================== CATEGORIES TAB ==================== */}
          {activeTab === "categories" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <motion.div
                    key={cat.id}
                    layout
                    className="bg-white rounded-2xl p-6 border border-cream-dark shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl">{cat.icon}</span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => openCategoryForm(cat)}
                          className="w-8 h-8 bg-cream rounded-lg flex items-center justify-center text-olive hover:bg-olive hover:text-white transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteCategory(cat.id)}
                          className="w-8 h-8 bg-cream rounded-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <h4 className="font-bold text-text mb-1">{cat.name}</h4>
                    <p className="text-text-muted text-xs">
                      {products.filter((p) => p.category === cat.id).length} منتج
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== ORDERS TAB ==================== */}
          {activeTab === "orders" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Filter */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { id: "all", label: "الكل" },
                  { id: "pending", label: "معلق" },
                  { id: "preparing", label: "قيد التحضير" },
                  { id: "ready", label: "جاهز" },
                  { id: "delivered", label: "تم التوصيل" },
                  { id: "cancelled", label: "ملغي" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setOrderFilter(f.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      orderFilter === f.id
                        ? "bg-olive text-white shadow-lg shadow-olive/20"
                        : "bg-white text-text-light border border-cream-dark hover:border-olive/30"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Orders Table */}
              <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-cream/50">
                      <tr>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-text-muted">العميل</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-text-muted">المنتجات</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-text-muted">الإجمالي</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-text-muted">الحالة</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-text-muted">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="border-b border-cream-dark/50 last:border-0">
                          <td className="px-4 py-4">
                            <p className="font-medium text-text text-sm">{order.customerName || "عميل"}</p>
                            <p className="text-text-muted text-xs" dir="ltr">{order.customerPhone}</p>
                          </td>
                          <td className="px-4 py-4">
                            <div className="space-y-1">
                              {order.items.map((item, i) => (
                                <p key={i} className="text-xs text-text-muted">
                                  {item.name} × {item.quantity}
                                </p>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-4 font-bold text-olive">{order.total} L.E</td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex px-3 py-1 rounded-lg text-xs font-semibold ${STATUS_COLORS[order.status]}`}>
                              {STATUS_LABELS[order.status]}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex gap-1">
                              {order.status !== "delivered" && order.status !== "cancelled" && (
                                <>
                                  {order.status === "pending" && (
                                    <button
                                      onClick={() => updateOrderStatus(order.id, "preparing")}
                                      className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600 transition-colors"
                                    >
                                      تحضير
                                    </button>
                                  )}
                                  {order.status === "preparing" && (
                                    <button
                                      onClick={() => updateOrderStatus(order.id, "ready")}
                                      className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600 transition-colors"
                                    >
                                      جاهز
                                    </button>
                                  )}
                                  {order.status === "ready" && (
                                    <button
                                      onClick={() => updateOrderStatus(order.id, "delivered")}
                                      className="px-3 py-1.5 bg-olive text-white text-xs rounded-lg hover:bg-olive-dark transition-colors"
                                    >
                                      تم التوصيل
                                    </button>
                                  )}
                                  <button
                                    onClick={() => updateOrderStatus(order.id, "cancelled")}
                                    className="px-3 py-1.5 bg-red-50 text-red-500 text-xs rounded-lg hover:bg-red-100 transition-colors"
                                  >
                                    إلغاء
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => deleteOrder(order.id)}
                                className="w-7 h-7 bg-cream rounded-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredOrders.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center text-text-muted">
                            لا توجد طلبات في هذه الفئة
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* ==================== PRODUCT MODAL ==================== */}
      <AnimatePresence>
        {showProductForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowProductForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-text text-lg">
                  {editingProduct ? "تعديل منتج" : "منتج جديد"}
                </h3>
                <button
                  onClick={() => setShowProductForm(false)}
                  className="w-8 h-8 bg-cream rounded-lg flex items-center justify-center text-text-muted hover:text-text transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">اسم المنتج</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">الوصف</label>
                  <textarea
                    rows={3}
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">السعر</label>
                    <input
                      type="number"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">الفئة</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">رابط الصورة</label>
                  <input
                    type="text"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">الوسم (Badge)</label>
                  <input
                    type="text"
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    placeholder="مثال: الأكثر مبيعاً"
                    className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={saveProduct}
                  className="flex-1 flex items-center justify-center gap-2 bg-olive text-white font-bold py-3 rounded-xl"
                >
                  <Save className="w-4 h-4" />
                  حفظ
                </motion.button>
                <button
                  onClick={() => setShowProductForm(false)}
                  className="flex-1 py-3 rounded-xl border border-cream-dark text-text font-semibold hover:bg-cream transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== CATEGORY MODAL ==================== */}
      <AnimatePresence>
        {showCategoryForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCategoryForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-text text-lg">
                  {editingCategory ? "تعديل فئة" : "فئة جديدة"}
                </h3>
                <button
                  onClick={() => setShowCategoryForm(false)}
                  className="w-8 h-8 bg-cream rounded-lg flex items-center justify-center text-text-muted hover:text-text transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">اسم الفئة</label>
                  <input
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text mb-2">الأيقونة (Emoji)</label>
                  <input
                    type="text"
                    value={categoryForm.icon}
                    onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all text-2xl"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={saveCategory}
                  className="flex-1 flex items-center justify-center gap-2 bg-olive text-white font-bold py-3 rounded-xl"
                >
                  <Save className="w-4 h-4" />
                  حفظ
                </motion.button>
                <button
                  onClick={() => setShowCategoryForm(false)}
                  className="flex-1 py-3 rounded-xl border border-cream-dark text-text font-semibold hover:bg-cream transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
