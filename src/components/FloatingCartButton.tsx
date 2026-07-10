import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function FloatingCartButton() {
  const { totalItems, setIsOpen, lastAddedId } = useCart();

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={() => setIsOpen(true)}
      className="fixed bottom-6 right-6 z-40 group"
    >
      <div className="relative">
        {/* Glow ring */}
        <AnimatePresence>
          {lastAddedId !== null && (
            <motion.div
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 1.6, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 rounded-full bg-orange"
            />
          )}
        </AnimatePresence>

        {/* Main button */}
        <div className="w-16 h-16 bg-gradient-to-br from-olive to-olive-dark rounded-2xl shadow-2xl shadow-olive/40 flex items-center justify-center relative overflow-hidden">
          {/* Shimmer effect */}
          <div className="absolute inset-0 animate-shimmer opacity-30" />

          <ShoppingBag className="w-7 h-7 text-white relative z-10" />

          {/* Badge */}
          <AnimatePresence mode="popLayout">
            {totalItems > 0 && (
              <motion.div
                key={totalItems}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className="absolute -top-2 -right-2 w-7 h-7 bg-orange text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg border-2 border-bg"
              >
                {totalItems}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap">
          <div className="bg-text text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            السلة
            <div className="absolute left-full top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-text rotate-45" />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
