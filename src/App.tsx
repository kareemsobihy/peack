import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Menu from "./components/Menu";
import Offers from "./components/Offers";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import FloatingCartButton from "./components/FloatingCartButton";
import CartDrawer from "./components/CartDrawer";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import { adminApi } from "./db/database";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Menu />
      <Offers />
      <About />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingCartButton />
      <CartDrawer />
      <ScrollToTop />
    </>
  );
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  return adminApi.isLoggedIn() ? <>{children}</> : <Navigate to="/admin" />;
}

export default function App() {
  return (
    <CartProvider>
      <LoadingScreen>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route
              path="/admin/dashboard"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </LoadingScreen>
    </CartProvider>
  );
}
