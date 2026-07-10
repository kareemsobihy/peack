import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Eye, Users, Award, Coffee } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "عميل سعيد", color: "bg-olive/10 text-olive" },
  { icon: Award, value: "3+", label: "سنوات خبرة", color: "bg-golden/10 text-golden" },
  { icon: Coffee, value: "50+", label: "منتج متنوع", color: "bg-orange/10 text-orange" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-olive/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-olive font-semibold text-sm tracking-wider uppercase mb-3">
            قصتنا
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-text mb-4">
            من نحن <span className="text-golden">؟</span>
          </h2>
          <div className="w-20 h-1 bg-orange rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-3xl overflow-hidden shadow-lg"
              >
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=500&fit=crop"
                  alt="ديكور الكافيه"
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-3xl overflow-hidden shadow-lg mt-8"
              >
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=500&fit=crop"
                  alt="قهوة مختصة"
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </motion.div>
            </div>
            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute bottom-4 right-4 glass rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-olive rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-text text-lg">#1</p>
                  <p className="text-xs text-text-muted">في المنزلة</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold text-text mb-6">
              قصة <span className="text-golden font-playfair">PEAK</span>
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              بدأت قصة PEAK من شغفنا العميق بعالم القهوة والحلويات. نؤمن أن كل كوب قهوة
              يحمل في طياته قصة، وكل قضمة حلوى تُخلد لحظة. من هنا جاءت فكرة إنشاء
              كافيه يجمع بين الأصالة والعصرية، يقدم تجربة فريدة لعشاق القهوة في
              المنزلة.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              نحرص على اختيار أفضل المكونات الطبيعية، ونعمل مع أمهر الشيفات والباريستا
              لنقدم لك منتجات لا تُنسى. هدفنا أن نكون وجهتك المفضلة في كل مرة
              تبحث فيها عن لحظة من الراحة والاستمتاع.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-cream-dark">
                <div className="w-12 h-12 bg-olive/10 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-olive" />
                </div>
                <h4 className="font-bold text-text mb-2">رسالتنا</h4>
                <p className="text-text-muted text-sm leading-relaxed">
                  تقديم تجربة قهوة استثنائية تجمع بين الجودة العالية والأجواء الدافئة
                  لكل زائر.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-cream-dark">
                <div className="w-12 h-12 bg-golden/10 rounded-xl flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-golden" />
                </div>
                <h4 className="font-bold text-text mb-2">رؤيتنا</h4>
                <p className="text-text-muted text-sm leading-relaxed">
                  أن نكون الوجهة الأولى لعشاق القهوة والحلويات في المنزلة والمناطق
                  المجاورة.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid sm:grid-cols-3 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 text-center border border-cream-dark shadow-sm hover:shadow-lg transition-all"
            >
              <div
                className={`w-16 h-16 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
              >
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-4xl font-black text-text mb-2">{stat.value}</div>
              <div className="text-text-muted font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
