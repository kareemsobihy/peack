import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Flame, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import { productsApi, categoriesApi, type Product, type Category } from "../db/database";

export default function Menu() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("hot");
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-50px" });
  const { addItem } = useCart();

  useEffect(() => {
    setCategories(categoriesApi.getAll().filter((c) => c.isActive));
    setProducts(productsApi.getAll());
  }, []);

  const filteredProducts = products.filter(
    (p) => p.category === activeCategory && p.isActive
  );

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setAddedIds((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  };

  return (
    <section id="menu" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-olive font-semibold text-sm tracking-wider uppercase mb-3">
            قائمتنا
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-text mb-4">
            اكتشف <span className="text-golden">المنيو</span>
          </h2>
          <div className="w-20 h-1 bg-orange rounded-full mx-auto" />
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-olive text-white shadow-lg shadow-olive/25"
                  : "bg-white text-text-light border border-cream-dark hover:border-olive/30"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-cream-dark/50"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.badge && (
                    <div className="absolute top-3 right-3 bg-orange text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      {product.badge}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-text text-lg">{product.name}</h3>
                    <span className="text-olive font-bold text-lg whitespace-nowrap">
                      {product.price} L.E
                    </span>
                  </div>
                  <p className="text-text-muted text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAddToCart(product)}
                    className={`w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition-colors duration-300 ${
                      addedIds.has(product.id)
                        ? "bg-olive text-white"
                        : "bg-cream hover:bg-olive hover:text-white text-text"
                    }`}
                  >
                    {addedIds.has(product.id) ? (
                      <>
                        <Check className="w-4 h-4" />
                        تمت الإضافة
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        أضف للطلب
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-text-muted text-lg">لا توجد منتجات في هذه الفئة حالياً</p>
          </div>
        )}
      </div>
    </section>
  );
}
