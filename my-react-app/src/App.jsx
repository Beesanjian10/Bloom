import { useState } from "react";
import Header from "./components/header";
import Footer from "./components/footer";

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
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState(() => {
  return JSON.parse(localStorage.getItem("bloom_cart")) || [];
});
function updateCart(newCart) {
  setCart(newCart);
  localStorage.setItem("bloom_cart", JSON.stringify(newCart));
}
function calculateCartCount() {
  let count = 0;

  cart.forEach(function(product) {
    count += product.quantity;
  });
  return count;
}

  const goTo = (newPage) => {
    setPage(newPage);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body">
      <Header currentPage={page} onNavigate={goTo}  cartCount={calculateCartCount()}/>

      <div className="grow">
        {page === "home" && <Home onNavigate={goTo} />}
        {page === "shop" && <Shop onNavigate={goTo} />}
        {page === "custom-bouquet" && <CustomBouquet onNavigate={goTo} />}
        {page === "care-guide" && <CareGuide onNavigate={goTo} />}
        {page === "about" && <About onNavigate={goTo} />}
        {page === "contact" && <Contact onNavigate={goTo} />}
        {page === "cart" && <Cart onNavigate={goTo} cart={cart} updateCart={updateCart}/>}
        {page === "checkout" && <Checkout onNavigate={goTo} />}
        {page === "auth" && <Auth onNavigate={goTo} />}
        {page === "product-details" && <ProductDetails onNavigate={goTo} />}
      </div>

      <Footer onNavigate={goTo} />
    </div>
  );
}