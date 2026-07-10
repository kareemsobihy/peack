import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Countdown from "react-countdown";
import { Clock, Gift, Percent } from "lucide-react";

const offers = [
  {
    id: 1,
    title: "عرض اليوم",
    description: "مشروبين ساخنين + صندوق حلويات مختارة",
    price: 120,
    originalPrice: 160,
    icon: Gift,
    color: "from-orange to-orange-light",
    badge: "وفر 40 جنيه",
  },
  {
    id: 2,
    title: "عرض الويكند",
    description: "4 مشروبات + 2 حلويات + وافل",
    price: 250,
    originalPrice: 320,
    icon: Percent,
    color: "from-olive to-olive-light",
    badge: "خصم 22%",
  },
];

function CountdownRenderer({
  days,
  hours,
  minutes,
  seconds,
}: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}) {
  const timeUnits = [
    { value: days, label: "يوم" },
    { value: hours, label: "ساعة" },
    { value: minutes, label: "دقيقة" },
    { value: seconds, label: "ثانية" },
  ];

  return (
    <div className="flex gap-3 justify-center">
      {timeUnits.map((unit) => (
        <div
          key={unit.label}
          className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 min-w-[70px] text-center"
        >
          <div className="text-2xl sm:text-3xl font-bold text-white">
            {String(unit.value).padStart(2, "0")}
          </div>
          <div className="text-white/70 text-xs mt-1">{unit.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function Offers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Set countdown to tomorrow midnight
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  return (
    <section id="offers" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange/5 via-bg to-olive/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-orange font-semibold text-sm tracking-wider uppercase mb-3">
            لا تفوتها
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-text mb-4">
            عروض <span className="text-orange">مميزة</span>
          </h2>
          <div className="w-20 h-1 bg-orange rounded-full mx-auto" />
        </motion.div>

        {/* Main Offer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="relative bg-gradient-to-br from-orange to-orange-light rounded-[2rem] p-8 sm:p-12 text-center shadow-2xl shadow-orange/30 overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Clock className="w-4 h-4" />
                ينتهي العرض قريباً
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                مشروبين + صندوق حلويات
              </h3>
              <p className="text-white/80 text-lg mb-6">
                استمتع بأفضل تشكيلة من مشروباتنا الساخنة مع صندوق حلويات مختارة
              </p>

              <div className="flex items-center justify-center gap-4 mb-8">
                <span className="text-5xl sm:text-6xl font-black text-white">
                  120
                </span>
                <div className="text-left">
                  <span className="text-white/60 line-through text-lg block">
                    160 L.E
                  </span>
                  <span className="text-white font-bold text-lg">L.E</span>
                </div>
              </div>

              <Countdown
                date={tomorrow}
                renderer={CountdownRenderer}
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-white text-orange font-bold px-10 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                احجز العرض الآن
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Secondary Offers */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-6 border border-cream-dark shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${offer.color} rounded-xl flex items-center justify-center`}
                >
                  <offer.icon className="w-6 h-6 text-white" />
                </div>
                <span className="bg-orange/10 text-orange text-xs font-bold px-3 py-1.5 rounded-lg">
                  {offer.badge}
                </span>
              </div>
              <h4 className="font-bold text-text text-lg mb-2">{offer.title}</h4>
              <p className="text-text-muted text-sm mb-4">{offer.description}</p>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-olive">{offer.price} L.E</span>
                <span className="text-text-muted line-through text-sm">
                  {offer.originalPrice} L.E
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
