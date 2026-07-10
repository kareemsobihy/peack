import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Send,
  Sparkles,
  Phone,
  User,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { ordersApi } from "../db/database";

const PHONE_NUMBER = "0503717317";
const WHATSAPP_NUMBER = "201130322170";

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isOpen,
    setIsOpen,
  } = useCart();

  const [customerPhone, setCustomerPhone] = useState("");
  const [customerName, setCustomerName] = useState("");

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;

    // Save order to database
    ordersApi.create({
      customerName: customerName || "عميل",
      customerPhone: customerPhone || "",
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: totalPrice,
      status: "pending",
      notes: "",
    });

    const orderLines = items.map(
      (item) =>
        `• ${item.name} × ${item.quantity} = ${item.price * item.quantity} L.E`
    );
    const message = [
      "🛒 *طلب جديد من PEAK Café*",
      "",
      "👤 *العميل:*",
      customerName ? `الاسم: ${customerName}` : "",
      customerPhone ? `رقم التليفون: ${customerPhone}` : "",
      "",
      "📦 *الطلب:*",
      ...orderLines,
      "",
      `💰 *الإجمالي: ${totalPrice} L.E*`,
      "",
      "📍 العنوان: [يرجى إضافة العنوان]",
    ]
      .filter(Boolean)
      .join("\n");

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
    clearCart();
    setIsOpen(false);
  };

  const handlePhoneCall = () => {
    window.open(`tel:${PHONE_NUMBER}`, "_self");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md z-50 bg-bg shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-cream-dark">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-olive/10 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-olive" />
                </div>
                <div>
                  <h2 className="font-bold text-text text-lg">سلة التسوق</h2>
                  <p className="text-text-muted text-xs">
                    {totalItems} {totalItems === 1 ? "منتج" : "منتجات"}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center text-text-muted hover:text-text transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-12"
                  >
                    <div className="w-24 h-24 bg-cream rounded-full flex items-center justify-center mb-4">
                      <ShoppingBag className="w-10 h-10 text-text-muted" />
                    </div>
                    <h3 className="font-bold text-text mb-2">السلة فارغة</h3>
                    <p className="text-text-muted text-sm max-w-xs">
                      ابدأ بإضافة منتجاتك المفضلة من المنيو
                    </p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50, scale: 0.9 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                      className="bg-white rounded-2xl p-4 border border-cream-dark shadow-sm group"
                    >
                      <div className="flex gap-4">
                        {/* Image */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="font-bold text-text text-sm truncate">
                              {item.name}
                            </h4>
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.8 }}
                              onClick={() => removeItem(item.id)}
                              className="text-red-400 hover:text-red-500 transition-colors p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </div>

                          <p className="text-olive font-bold text-sm mb-3">
                            {item.price} L.E
                          </p>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-3">
                            <motion.button
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.85 }}
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="w-8 h-8 bg-cream rounded-lg flex items-center justify-center text-text hover:bg-olive hover:text-white transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </motion.button>

                            <AnimatePresence mode="popLayout">
                              <motion.span
                                key={item.quantity}
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                className="w-8 text-center font-bold text-text"
                              >
                                {item.quantity}
                              </motion.span>
                            </AnimatePresence>

                            <motion.button
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.85 }}
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="w-8 h-8 bg-cream rounded-lg flex items-center justify-center text-text hover:bg-olive hover:text-white transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </motion.button>

                            <span className="mr-auto font-bold text-text">
                              {item.price * item.quantity} L.E
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="p-6 border-t border-cream-dark bg-white/50 backdrop-blur-sm"
              >
                {/* Customer Info */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-text-muted mb-2">
                    <User className="w-4 h-4" />
                    <span>بيانات العميل (اختياري)</span>
                  </div>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="الاسم (اختياري)"
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-dark bg-bg text-text text-sm placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="رقم التليفون (اختياري)"
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-dark bg-bg text-text text-sm placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  />
                </div>

                {/* Phone number display */}
                <div className="flex items-center justify-between bg-cream rounded-xl px-4 py-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-golden" />
                    <span className="text-sm text-text-muted">رقم الطلبات:</span>
                  </div>
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="font-bold text-text hover:text-olive transition-colors"
                    dir="ltr"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>

                {/* Summary */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">المجموع الفرعي</span>
                    <span className="text-text font-medium">
                      {totalPrice} L.E
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">التوصيل</span>
                    <span className="text-olive font-medium">مجاني</span>
                  </div>
                  <div className="h-px bg-cream-dark my-2" />
                  <div className="flex justify-between">
                    <span className="font-bold text-text">الإجمالي</span>
                    <span className="font-black text-olive text-xl">
                      {totalPrice} L.E
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  {/* WhatsApp */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsAppOrder}
                    className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-500/25 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الطلب عبر واتساب
                  </motion.button>

                  {/* Phone Call */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePhoneCall}
                    className="w-full flex items-center justify-center gap-2 bg-golden hover:bg-golden-light text-white font-bold py-4 rounded-2xl shadow-lg shadow-golden/25 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    اتصل بالطلب — {PHONE_NUMBER}
                  </motion.button>

                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsOpen(false)}
                      className="flex-1 flex items-center justify-center gap-2 bg-olive hover:bg-olive-dark text-white font-semibold py-3 rounded-xl transition-colors"
                    >
                      <Sparkles className="w-4 h-4" />
                      متابعة التسوق
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={clearCart}
                      className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 font-semibold py-3 px-4 rounded-xl transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      إفراغ
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
