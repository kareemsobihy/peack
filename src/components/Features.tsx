import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Cake, Zap } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "قهوة مختارة بعناية",
    description:
      "نختار أفضل حبوب البن من المزارع العالمية ونحمصها بعناية لتقديم كوب قهوة لا يُنسى",
    color: "bg-olive/10 text-olive",
    borderColor: "border-olive/20",
  },
  {
    icon: Cake,
    title: "حلويات طازجة يومياً",
    description:
      "معجناتنا وحلوياتنا تُحضر يومياً بأيدي أمهر الشيفات بأجود المكونات الطبيعية",
    color: "bg-golden/10 text-golden",
    borderColor: "border-golden/20",
  },
  {
    icon: Zap,
    title: "خدمة سريعة ومميزة",
    description:
      "طاقمنا المدرب على أعلى مستوى يضمن لك تجربة خدمة سريعة وودودة في كل زيارة",
    color: "bg-orange/10 text-orange",
    borderColor: "border-orange/20",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`relative bg-white rounded-3xl p-8 border ${feature.borderColor} shadow-sm hover:shadow-xl transition-shadow duration-300 group`}
    >
      <div
        className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
      >
        <feature.icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-text mb-3">{feature.title}</h3>
      <p className="text-text-muted leading-relaxed text-sm">{feature.description}</p>

      {/* Decorative corner */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-transparent group-hover:border-current opacity-20 rounded-tl-lg transition-colors duration-300" />
    </motion.div>
  );
}

export default function Features() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-olive font-semibold text-sm tracking-wider uppercase mb-3">
            لماذا تختارنا
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-text mb-4">
            ما يميز <span className="text-golden">PEAK</span>
          </h2>
          <div className="w-20 h-1 bg-orange rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
