import { Coffee, MapPin, Phone, MessageCircle, Globe, Share2 } from "lucide-react";

const quickLinks = [
  { name: "الرئيسية", href: "#hero" },
  { name: "المنيو", href: "#menu" },
  { name: "العروض", href: "#offers" },
  { name: "من نحن", href: "#about" },
  { name: "تواصل معنا", href: "#contact" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-text text-white relative overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-olive via-golden to-orange" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-olive rounded-xl flex items-center justify-center shadow-lg">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-playfair text-3xl font-bold text-white leading-none">
                  PEAK
                </span>
                <p className="text-white/50 text-xs -mt-1">CAFÉ</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              لما الحلو يدوق الحلو. استمتع بأفضل تجربة قهوة ومعجنات في المنزلة.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-olive rounded-xl flex items-center justify-center transition-colors"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-olive rounded-xl flex items-center justify-center transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/201130322170"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-xl flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-5">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className="text-white/60 hover:text-olive transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/admin"
                  className="text-white/60 hover:text-orange transition-colors text-sm"
                >
                  لوحة التحكم
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-5">معلومات التواصل</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  المنزلة - بجوار بنك مصر الإسلامي
                </span>
              </li>
              <li>
                <a
                  href="tel:0503717317"
                  className="flex items-center gap-3 text-white/60 hover:text-olive transition-colors text-sm"
                >
                  <Phone className="w-5 h-5 text-olive shrink-0" />
                  0503717317
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201130322170"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-green-400 transition-colors text-sm"
                >
                  <MessageCircle className="w-5 h-5 text-green-400 shrink-0" />
                  01130322170
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="font-bold text-lg mb-5">مواعيد العمل</h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm">
                <span className="text-white/60">السبت - الخميس</span>
                <span className="text-white font-medium">8 ص - 12 ص</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-white/60">الجمعة</span>
                <span className="text-white font-medium">2 م - 12 ص</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-olive/10 rounded-xl border border-olive/20">
              <p className="text-olive text-sm font-semibold">
                نحن نستقبل طلبات التوصيل خلال مواعيد العمل
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} PEAK Café. جميع الحقوق محفوظة.
          </p>
          <p className="text-white/40 text-sm">
            صُنع بـ <span className="text-red-400">♥</span> في المنزلة
          </p>
        </div>
      </div>
    </footer>
  );
}
