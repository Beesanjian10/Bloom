import { useState, useEffect } from "react";

export default function Header({ currentPage, onNavigate, cartCount = 0, user, onLogout }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 80) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { label: "Shop", page: "shop" },
    { label: "Custom Bouquet", page: "custom-bouquet" },
    { label: "Care Guides", page: "care-guide" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-bloom-cream/90 backdrop-blur-md border-b border-bloom-border transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 min-h-20 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="group flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-bloom-primary rounded-lg p-1 cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-9 h-9 transition-transform duration-300 group-hover:rotate-12">
            <svg
              viewBox="0 0 160 160"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="navPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E8799A" />
                  <stop offset="100%" stopColor="#8E2C57" />
                </linearGradient>
                <linearGradient id="navInnerGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F7D6E0" />
                  <stop offset="100%" stopColor="#E8799A" />
                </linearGradient>
              </defs>
              <g transform="translate(80,80)">
                <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" fill="url(#navPetalGrad)" opacity="0.95" />
                <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(72)" fill="url(#navPetalGrad)" opacity="0.95" />
                <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(144)" fill="url(#navPetalGrad)" opacity="0.95" />
                <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(216)" fill="url(#navPetalGrad)" opacity="0.95" />
                <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(288)" fill="url(#navPetalGrad)" opacity="0.95" />
                <path d="M 0,-48 C 13,-36 17,-18 0,-5 C -17,-18 -13,-36 0,-48 Z" transform="rotate(36)" fill="url(#navInnerGrad)" opacity="0.85" />
                <path d="M 0,-48 C 13,-36 17,-18 0,-5 C -17,-18 -13,-36 0,-48 Z" transform="rotate(108)" fill="url(#navInnerGrad)" opacity="0.85" />
                <path d="M 0,-48 C 13,-36 17,-18 0,-5 C -17,-18 -13,-36 0,-48 Z" transform="rotate(180)" fill="url(#navInnerGrad)" opacity="0.85" />
                <path d="M 0,-48 C 13,-36 17,-18 0,-5 C -17,-18 -13,-36 0,-48 Z" transform="rotate(252)" fill="url(#navInnerGrad)" opacity="0.85" />
                <path d="M 0,-48 C 13,-36 17,-18 0,-5 C -17,-18 -13,-36 0,-48 Z" transform="rotate(324)" fill="url(#navInnerGrad)" opacity="0.85" />
                <circle cx="0" cy="0" r="8" fill="#8E2C57" />
                <circle cx="0" cy="0" r="3.5" fill="#FFF9F5" />
              </g>
            </svg>
          </span>
          <span className="font-serif text-2xl font-medium tracking-tight text-bloom-heading group-hover:text-bloom-primary transition-colors">
            Bloom
          </span>
        </button>

        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center gap-5 lg:gap-9 text-[15px] font-normal tracking-wide">
          {navLinks.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => onNavigate(item.page)}
              className={`transition-colors duration-150 cursor-pointer ${
                currentPage === item.page
                  ? "text-bloom-primary font-semibold"
                  : "text-bloom-body hover:text-bloom-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center space-x-3 sm:space-x-5 text-bloom-heading">
          <button
            type="button"
            onClick={() => onNavigate("shop")}
            aria-label="Search collection"
            className="p-2 rounded-full text-bloom-body hover:text-bloom-primary hover:bg-bloom-secondary-light transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>

          {/* Cart Button with Dynamic Count Badge */}
          <button
            type="button"
            onClick={() => onNavigate("cart")}
            aria-label="Shopping Cart"
            className="relative p-2 rounded-full text-bloom-body hover:text-bloom-primary hover:bg-bloom-secondary-light transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25c-.669 0-1.189-.578-1.119-1.243l1.263-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            <span className="absolute top-1 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-semibold text-white bg-bloom-primary rounded-full">
              {cartCount}
            </span>
          </button>

          {/* Account / Login Button */}
          {user ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate("auth")}
                title={user.displayName || user.email}
                className="w-8 h-8 rounded-full bg-bloom-primary text-white text-xs font-semibold flex items-center justify-center hover:bg-bloom-primary-hover transition-colors shadow-sm cursor-pointer uppercase"
              >
                {(user.displayName || user.email || "U")[0]}
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="text-xs font-medium text-bloom-body hover:text-bloom-primary underline cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate("auth")}
              aria-label="My Account"
              className="w-8 h-8 rounded-full bg-bloom-primary text-white flex items-center justify-center hover:bg-bloom-primary-hover transition-colors shadow-sm cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}