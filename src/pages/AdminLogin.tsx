import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Coffee, Lock, User, Eye, EyeOff } from "lucide-react";
import { adminApi } from "../db/database";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const success = adminApi.login(username, password);
      if (success) {
        navigate("/admin/dashboard");
      } else {
        setError("اسم المستخدم أو كلمة المرور غير صحيحة");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-olive rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-olive/30"
          >
            <Coffee className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="font-playfair text-4xl font-black text-text mb-2">
            <span className="text-golden">P</span>
            <span className="text-olive">E</span>
            <span className="text-golden">A</span>
            <span className="text-olive">K</span>
          </h1>
          <p className="text-text-muted">لوحة تحكم الإدارة</p>
        </div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-cream-dark"
        >
          <h2 className="text-xl font-bold text-text mb-6 text-center">
            تسجيل الدخول
          </h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 text-red-500 text-sm px-4 py-3 rounded-xl mb-4 text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-text mb-2">
                اسم المستخدم
              </label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pr-12 pl-4 py-3.5 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  placeholder="admin"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12 pl-12 py-3.5 rounded-xl border border-cream-dark bg-bg text-text placeholder:text-text-muted focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 transition-all"
                  placeholder="••••••••"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 bg-olive hover:bg-olive-dark disabled:opacity-60 text-white font-bold py-4 rounded-2xl shadow-lg shadow-olive/25 transition-colors"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                <Lock className="w-5 h-5" />
              )}
              {loading ? "جاري الدخول..." : "تسجيل الدخول"}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-sm text-text-muted hover:text-olive transition-colors"
            >
              العودة للموقع الرئيسي
            </a>
          </div>
        </motion.div>

        {/* Hint */}
        <p className="text-center text-text-muted/50 text-xs mt-6">
          اسم المستخدم: admin | كلمة المرور: peak2024
        </p>
      </motion.div>
    </div>
  );
}
