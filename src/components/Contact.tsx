import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, MessageCircle, Send, Clock, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "العنوان",
    content: "المنزلة - بجوار بنك مصر الإسلامي",
    color: "bg-olive/10 text-olive",
  },
  {
    icon: Phone,
    title: "التليفون",
    content: "0503717317",
    href: "tel:0503717317",
    color: "bg-golden/10 text-golden",
  },
  {
    icon: MessageCircle,
    title: "واتساب",
    content: "01130322170",
    href: "https://wa.me/201130322170",
    color: "bg-orange/10 text-orange",
  },
  {
    icon: Clock,
    title: "مواعيد العمل",
    content: "يومياً من 8 صباحاً حتى 12 منتصف الليل",
    color: "bg-olive/10 text-olive",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-olive/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-olive font-semibold text-sm tracking-wider uppercase mb-3">
            نحن هنا
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-text mb-4">
            تواصل <span className="text-golden">معنا</span>
          </h2>
          <div className="w-20 h-1 bg-orange rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-white rounded-2xl p-5 border border-cream-dark hover:shadow-lg transition-all group"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block"
                    >
                      <div
                        className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                      >
                        <item.icon className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-text mb-1">{item.title}</h4>
                      <p className="text-text-muted text-sm">{item.content}</p>
                    </a>
                  ) : (
                    <>
                      <div
                        className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                      >
                        <item.icon className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-text mb-1">{item.title}</h4>
                      <p className="text-text-muted text-sm">{item.content}</p>
                    </>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-lg border border-cream-dark h-64 sm:h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3418.0!2d31.35!3d31.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDAwJzAwLjAiTiAzMcKwMjEnMDAuMCJF!5e0!3m2!1sen!2seg!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع كافيه PEAK"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="bg-white rounded-3xl p-8 border border-cream-dark shadow-lg">
              <h3 className="text-2xl font-bold text-text mb-2">أرسل لنا رسالة</h3>
              <p className="text-text-muted mb-6">
                نحن نحب أن نسمع منك! اترك لنا رسالة وسنرد عليك في أقرب وقت.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-20 h-20 bg-olive/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-olive" />
                  </div>
                  <h4 className="text-xl font-bold text-text mb-2">
                    تم إرسال رسالتك بنجاح!
                  </h4>
                  <p className="text-text-muted">
                    سنتواصل معك في أقرب وقت ممكن.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      الاسم
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                      placeholder="أدخل اسمك"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      رقم التليفون
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                      placeholder="أدخل رقم تليفونك"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      الرسالة
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 bg-olive hover:bg-olive-dark text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-olive/25"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الرسالة
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
