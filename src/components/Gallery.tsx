import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop", alt: "قهوة مختصة" },
  { id: 2, src: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&h=600&fit=crop", alt: "كرواسان" },
  { id: 3, src: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&h=600&fit=crop", alt: "وافل" },
  { id: 4, src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=600&fit=crop", alt: "تيراميسو" },
  { id: 5, src: "https://images.unsplash.com/photo-1517701604599-bb29b5dd7359?w=600&h=600&fit=crop", alt: "آيس لاتيه" },
  { id: 6, src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&h=600&fit=crop", alt: "تشيز كيك" },
  { id: 7, src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=600&fit=crop", alt: "ديكور الكافيه" },
  { id: 8, src: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=600&h=600&fit=crop", alt: "بوكس حلويات" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-olive font-semibold text-sm tracking-wider uppercase mb-3">
            لمحات من مكاننا
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-text mb-4">
            معرض <span className="text-golden">الصور</span>
          </h2>
          <div className="w-20 h-1 bg-orange rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                style={{ minHeight: index === 0 || index === 5 ? "400px" : "200px" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="flex items-center gap-2 text-white">
                  <ZoomIn className="w-4 h-4" />
                  <span className="text-sm font-medium">{image.alt}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-6 left-6 text-white/80 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </motion.button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={images[selectedImage].src}
              alt={images[selectedImage].alt}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-6 text-white/80 text-lg font-medium">
              {images[selectedImage].alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
