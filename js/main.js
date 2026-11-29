// 1. Automatically detects if the current page is index.html or inside /pages/
const isSubPage = window.location.pathname.includes("/pages/");
const homePath = isSubPage ? "../index.html" : "index.html";
const pagePath = isSubPage ? "" : "pages/";

// 2. Shared Cart Helper Functions (Used by Beesan, Baylasan & Jana)
function getCart() {
  return JSON.parse(localStorage.getItem("bloom_cart")) || [];
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("bloom_cart", JSON.stringify(cart));
  updateCartBadge();
  alert(`${product.name} added to your Bloom bag!`);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const totalItems = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
}

// 3. Inject Bloom Stitch Navbar & Footer on Every Page
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const footer = document.getElementById("footer");

  if (navbar) {
    navbar.innerHTML = `
      <header class="sticky top-0 z-50 w-full bg-bloom-cream/90 backdrop-blur-md border-b border-bloom-border transition-all duration-300">
        <div class="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          
          <!-- Brand Logo & Wordmark -->
          <a href="${homePath}" class="group flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-bloom-primary rounded-lg p-1">
            <span class="relative flex items-center justify-center w-9 h-9 transition-transform duration-300 group-hover:rotate-12">
              <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="navPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#E8799A" />
                    <stop offset="100%" stop-color="#8E2C57" />
                  </linearGradient>
                  <linearGradient id="navInnerGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#F7D6E0" />
                    <stop offset="100%" stop-color="#E8799A" />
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
            <span class="font-serif text-2xl font-medium tracking-tight text-bloom-heading group-hover:text-bloom-primary transition-colors">
              Bloom
            </span>
          </a>

          <!-- Desktop Navigation Links -->
          <nav class="hidden md:flex items-center space-x-9 text-[15px] font-normal tracking-wide">
            <a href="${pagePath}shop.html" class="text-bloom-body hover:text-bloom-primary transition-colors duration-150">Shop</a>
            <a href="${pagePath}custom-bouquet.html" class="text-bloom-body hover:text-bloom-primary transition-colors duration-150">Custom Bouquet</a>
            <a href="${pagePath}care-guide.html" class="text-bloom-body hover:text-bloom-primary transition-colors duration-150">Care Guides</a>
            <a href="${pagePath}about.html" class="text-bloom-body hover:text-bloom-primary transition-colors duration-150">About</a>
            <a href="${pagePath}contact.html" class="text-bloom-body hover:text-bloom-primary transition-colors duration-150">Contact</a>
          </nav>

          <!-- Right Utility Actions -->
          <div class="flex items-center space-x-3 sm:space-x-5 text-bloom-heading">
            <a href="${pagePath}shop.html" aria-label="Search collection" class="p-2 rounded-full text-bloom-body hover:text-bloom-primary hover:bg-bloom-secondary-light transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </a>

            <!-- Cart Button with Dynamic Count Badge -->
            <a href="${pagePath}cart.html" aria-label="Shopping Cart" class="relative p-2 rounded-full text-bloom-body hover:text-bloom-primary hover:bg-bloom-secondary-light transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25c-.669 0-1.189-.578-1.119-1.243l1.263-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <span id="cart-count" class="absolute top-1 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-semibold text-white bg-bloom-primary rounded-full">
                0
              </span>
            </a>

            <!-- Account / Login Button -->
            <a href="${pagePath}auth.html" aria-label="My Account" class="w-8 h-8 rounded-full bg-bloom-primary text-white flex items-center justify-center hover:bg-bloom-primary-hover transition-colors shadow-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </a>
          </div>

        </div>
      </header>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="w-full bg-bloom-cream border-t border-bloom-border transition-colors mt-16">
        <div class="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-12">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
            
            <div class="lg:col-span-4 space-y-4">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 flex items-center justify-center">
                  <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(80,80)">
                      <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" fill="#8E2C57" />
                      <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(72)" fill="#8E2C57" />
                      <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(144)" fill="#8E2C57" />
                      <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(216)" fill="#8E2C57" />
                      <path d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z" transform="rotate(288)" fill="#8E2C57" />
                      <circle cx="0" cy="0" r="9" fill="#E8799A" />
                      <circle cx="0" cy="0" r="4" fill="#FFF9F5" />
                    </g>
                  </svg>
                </span>
                <span class="font-serif text-2xl font-medium tracking-tight text-bloom-heading">
                  Bloom Floral
                </span>
              </div>
              <p class="text-sm leading-relaxed text-bloom-muted max-w-sm">
                Curated botanical arrangements and bespoke seasonal florals crafted with artistic grace, celebrating nature's most exquisite fleeting blooms.
              </p>
              <div class="pt-2 text-xs text-bloom-muted space-y-1">
                <p class="font-medium text-bloom-heading uppercase tracking-wider text-[11px]">Studio & Flagship</p>
                <p>418 Blossom Lane, Garden District</p>
                <p><a href="mailto:concierge@bloomatelier.com" class="hover:text-bloom-primary transition-colors">concierge@bloomatelier.com</a></p>
              </div>
            </div>

            <div class="lg:col-span-2 space-y-4">
              <h4 class="font-sans text-xs font-semibold text-bloom-heading uppercase tracking-wider">Collection</h4>
              <ul class="space-y-2.5 text-sm">
                <li><a href="${pagePath}shop.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Shop All</a></li>
                <li><a href="${pagePath}shop.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Seasonal Stems</a></li>
                <li><a href="${pagePath}product-details.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Featured Bouquet</a></li>
                <li><a href="${pagePath}cart.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Shopping Bag</a></li>
              </ul>
            </div>

            <div class="lg:col-span-2 space-y-4">
              <h4 class="font-sans text-xs font-semibold text-bloom-heading uppercase tracking-wider">Studio</h4>
              <ul class="space-y-2.5 text-sm">
                <li><a href="${pagePath}custom-bouquet.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Custom Bouquet</a></li>
                <li><a href="${pagePath}care-guide.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Care Guides</a></li>
                <li><a href="${pagePath}about.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">About Bloom</a></li>
                <li><a href="${pagePath}contact.html" class="text-bloom-muted hover:text-bloom-primary transition-colors">Contact Concierge</a></li>
              </ul>
            </div>

            <div class="lg:col-span-4">
              <div class="bg-bloom-surface rounded-bloom-lg border border-bloom-border p-6 shadow-bloom-subtle space-y-4">
                <h4 class="font-serif text-lg font-medium text-bloom-heading">The Bloom Gazette</h4>
                <p class="text-xs text-bloom-muted leading-relaxed">
                  Receive botanical musings, invitations to seasonal releases, and floral styling notes.
                </p>
                <form onsubmit="event.preventDefault(); alert('Welcome to The Bloom Gazette!');" class="flex items-center gap-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    required
                    class="flex-1 min-w-0 px-3.5 py-2.5 bg-bloom-cream/60 border border-bloom-border-medium rounded-xl text-xs text-bloom-heading placeholder:text-bloom-subtle focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition-colors"
                  />
                  <button
                    type="submit"
                    class="px-4 py-2.5 bg-bloom-primary hover:bg-bloom-primary-hover active:bg-[#5C1936] text-white text-xs font-medium rounded-xl transition-all duration-150 shadow-sm hover:shadow"
                  >
                    Join
                  </button>
                </form>
              </div>
            </div>

          </div>

          <div class="pt-8 border-t border-bloom-border flex flex-col sm:flex-row items-center justify-between text-xs text-bloom-muted gap-4">
            <p>© 2026 Bloom Botanical Atelier. Crafted with quiet elegance.</p>
            <div class="flex items-center space-x-6">
              <a href="${pagePath}about.html" class="hover:text-bloom-primary transition-colors">Privacy Policy</a>
              <a href="${pagePath}checkout.html" class="hover:text-bloom-primary transition-colors">Delivery & Checkout</a>
              <a href="${pagePath}care-guide.html" class="hover:text-bloom-primary transition-colors">Sustainability Pledge</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  updateCartBadge();
});