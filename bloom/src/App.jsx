import { useState } from "react";
import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import { useProductsApi } from "./hooks/useProductsApi";
import { useFirebaseAuth } from "./hooks/useFirebaseAuth";

import Home from "./pages/home";
import Shop from "./pages/shop";
import CustomBouquet from "./pages/custom-bouquet";
import CareGuide from "./pages/care-guide";
import About from "./pages/about";
import Contact from "./pages/contact";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";
import Auth from "./pages/auth";
import ProductDetails from "./pages/product-details";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Mocki.io Products API
  const { products, loading: productsLoading } = useProductsApi();

  // 2. Firebase Auth State
  const authState = useFirebaseAuth();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("bloom_cart")) || [];
  });

  function updateCart(newCart) {
    setCart(newCart);
    localStorage.setItem("bloom_cart", JSON.stringify(newCart));
  }

  function calculateCartCount() {
    return cart.reduce((sum, product) => sum + product.quantity, 0);
  }

  const goTo = (newPage) => {
    const path = newPage === "home" ? "/" : `/${newPage}`;
    navigate(path);
    window.scrollTo(0, 0);
  };

  const openProductDetails = (product) => {
    setSelectedProduct(product);
    goTo("product-details");
  };

  const currentPage =
    location.pathname === "/" ? "home" : location.pathname.replace("/", "");

  const activeProduct = selectedProduct || products[1] || products[0];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body">
      <Header
        currentPage={currentPage}
        onNavigate={goTo}
        cartCount={calculateCartCount()}
        user={authState.user}
        onLogout={authState.logout}
      />

      <div className="grow">
        <Routes>
          <Route path="/" element={<Home onNavigate={goTo} />} />
          <Route
            path="/shop"
            element={
              <Shop
                products={products}
                loading={productsLoading}
                onNavigate={goTo}
                onSelectProduct={openProductDetails}
                cart={cart}
                updateCart={updateCart}
              />
            }
          />
          <Route
            path="/custom-bouquet"
            element={
              <CustomBouquet
                onNavigate={goTo}
                cart={cart}
                updateCart={updateCart}
              />
            }
          />
          <Route path="/care-guide" element={<CareGuide onNavigate={goTo} />} />
          <Route path="/about" element={<About onNavigate={goTo} />} />
          <Route path="/contact" element={<Contact onNavigate={goTo} />} />
          <Route
            path="/cart"
            element={
              <Cart onNavigate={goTo} cart={cart} updateCart={updateCart} />
            }
          />
          <Route path="/checkout" element={<Checkout onNavigate={goTo} />} />
          <Route
            path="/auth"
            element={<Auth onNavigate={goTo} {...authState} />}
          />
          <Route
            path="/product-details"
            element={
              <ProductDetails
                product={activeProduct}
                allProducts={products}
                onNavigate={goTo}
                onSelectProduct={openProductDetails}
                cart={cart}
                updateCart={updateCart}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer onNavigate={goTo} />
    </div>
  );
}