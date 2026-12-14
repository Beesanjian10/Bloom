import "../css/global.css";
import "../css/shop.css";
import "../data/products.js";
import { useShopCart } from "../hooks/useShopCart";
import { useProductFilters } from "../hooks/useProductFilters";

const PRODUCTS = [
  { id: 1, name: "Sunny Meadow Petite", category: "Rustic Bouquet", filterCategory: "Hand-tied Bouquets", price: 42.00, color: "yellow", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-01-yellow-rustic-small.jpg", badge: "Bestseller" },
  { id: 2, name: "The Blush Reverie", category: "Romantic Bouquet", filterCategory: "Hand-tied Bouquets", price: 68.00, color: "pink", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-02-pink-romantic-medium.jpg", badge: "Bestseller" },
  { id: 3, name: "Midnight Velvet Peony", category: "Luxury Arrangement", filterCategory: "Luxury Arrangements", price: 115.00, color: "berry", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-03-burgundy-moody-large.jpg", badge: "Limited Edition" },
  { id: 4, name: "Golden Sunrise Bunch", category: "Seasonal Collection", filterCategory: "Hand-tied Bouquets", price: 82.00, color: "yellow", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-04-yellow-sunny-large.jpg", badge: "Same-Day" },
  { id: 5, name: "Spring Breeze Pastel", category: "Hand-tied Bouquet", filterCategory: "Hand-tied Bouquets", price: 64.00, color: "pink", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-05-pastel-airy-medium.jpg", badge: null },
  { id: 6, name: "Ivory Grace Bridal", category: "Bridal Collection", filterCategory: "Bridal & Modern", price: 125.00, color: "cream", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-06-white-bridal-large.jpg", badge: "Limited Edition" },
  { id: 7, name: "Desert Sunset Boho", category: "Dried & Boho", filterCategory: "Dried & Boho", price: 70.00, color: "pink", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-07-terracotta-boho-medium.jpg", badge: null },
  { id: 8, name: "Classic Crimson Roses", category: "Romance Collection", filterCategory: "Luxury Arrangements", price: 98.00, color: "berry", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-08-red-classic-large.jpg", badge: "Bestseller" },
  { id: 9, name: "Island Paradise Mix", category: "Exotic Stems", filterCategory: "Bridal & Modern", price: 92.00, color: "pink", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-09-tropical-vibrant-large.jpg", badge: "New" },
  { id: 10, name: "Ocean Mist Hydrangea", category: "Seasonal Collection", filterCategory: "Bridal & Modern", price: 88.00, color: "cream", occasions: ["Sympathy", "Just Because"], image: "../images/bouquet-10-blue-serene-large.jpg", badge: null },
  { id: 11, name: "Pure White Elegance", category: "Modern Arrangement", filterCategory: "Bridal & Modern", price: 65.00, color: "cream", occasions: ["Sympathy", "Anniversary"], image: "../images/bouquet-11-white-modern-medium.jpg", badge: "Same-Day" },
  { id: 12, name: "Autumn Harvest Glow", category: "Seasonal Collection", filterCategory: "Dried & Boho", price: 85.00, color: "yellow", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-12-orange-autumn-large.jpg", badge: null },
  { id: 13, name: "Lavender Fields Dream", category: "Hand-tied Bouquet", filterCategory: "Hand-tied Bouquets", price: 62.00, color: "pink", occasions: ["Birthday", "Sympathy", "Just Because"], image: "../images/bouquet-13-lavender-whimsical-medium.jpg", badge: null },
  { id: 14, name: "Dawn Coral Ranunculus", category: "Romantic Bouquet", filterCategory: "Hand-tied Bouquets", price: 90.00, color: "pink", occasions: ["Birthday", "Romance"], image: "../images/bouquet-14-coral-romantic-large.jpg", badge: "Same-Day" },
  { id: 15, name: "Emerald Garden Foliage", category: "Botanical Greens", filterCategory: "Bridal & Modern", price: 78.00, color: "green", occasions: ["Sympathy", "Just Because"], image: "../images/bouquet-15-green-botanical-large.jpg", badge: null },
  { id: 16, name: "Wild Chamomile Petite", category: "Rustic Bouquet", filterCategory: "Hand-tied Bouquets", price: 45.00, color: "cream", occasions: ["Sympathy", "Just Because"], image: "../images/bouquet-16-white-meadow-small.jpg", badge: null },
  { id: 17, name: "Royal Plum Drama", category: "Luxury Arrangement", filterCategory: "Luxury Arrangements", price: 110.00, color: "berry", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-17-purple-dramatic-large.jpg", badge: "Limited Edition" },
  { id: 18, name: "Soft Lilac Whisper", category: "Hand-tied Bouquet", filterCategory: "Hand-tied Bouquets", price: 66.00, color: "pink", occasions: ["Birthday", "Sympathy"], image: "../images/bouquet-18-lilac-calming-medium.jpg", badge: null },
  { id: 19, name: "Tangerine Joy Bunch", category: "Seasonal Collection", filterCategory: "Hand-tied Bouquets", price: 58.00, color: "yellow", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-19-orange-cheerful-medium.jpg", badge: null },
  { id: 20, name: "Minimalist Lily Stem", category: "Modern Arrangement", filterCategory: "Bridal & Modern", price: 60.00, color: "cream", occasions: ["Sympathy", "Just Because"], image: "../images/bouquet-20-white-minimal-medium.jpg", badge: null },
  { id: 21, name: "Blush Pampas Boho", category: "Dried & Boho", filterCategory: "Dried & Boho", price: 94.00, color: "pink", occasions: ["Birthday", "Anniversary"], image: "../images/bouquet-21-blush-boho-large.jpg", badge: "Bestseller" },
  { id: 22, name: "Soft Peach Sorbet", category: "Romantic Bouquet", filterCategory: "Hand-tied Bouquets", price: 86.00, color: "pink", occasions: ["Birthday", "Romance"], image: "../images/bouquet-22-peach-soft-large.jpg", badge: null },
  { id: 23, name: "Bold Magenta Bloom", category: "Luxury Arrangement", filterCategory: "Luxury Arrangements", price: 96.00, color: "berry", occasions: ["Birthday", "Romance"], image: "../images/bouquet-23-magenta-bold-large.jpg", badge: "New" },
  { id: 24, name: "Countryside Poppy Mix", category: "Rustic Bouquet", filterCategory: "Dried & Boho", price: 63.00, color: "yellow", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-24-poppy-rustic-medium.jpg", badge: null },
  { id: 25, name: "Earthy Ivory Charm", category: "Dried & Boho", filterCategory: "Dried & Boho", price: 68.00, color: "cream", occasions: ["Sympathy", "Just Because"], image: "../images/bouquet-25-ivory-earthy-medium.jpg", badge: null },
  { id: 26, name: "Golden Amber Bouquet", category: "Seasonal Collection", filterCategory: "Dried & Boho", price: 89.00, color: "yellow", occasions: ["Birthday", "Anniversary"], image: "../images/bouquet-26-gold-autumn-large.jpg", badge: null },
  { id: 27, name: "Rich Berry Delight", category: "Luxury Arrangement", filterCategory: "Luxury Arrangements", price: 105.00, color: "berry", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-27-berry-rich-large.jpg", badge: "Bestseller" },
  { id: 28, name: "Cream Satin Bridal", category: "Bridal Collection", filterCategory: "Bridal & Modern", price: 120.00, color: "cream", occasions: ["Anniversary", "Romance"], image: "../images/bouquet-28-cream-bridal-large.jpg", badge: null },
  { id: 29, name: "Playful Fuchsia Pop", category: "Exotic Stems", filterCategory: "Luxury Arrangements", price: 84.00, color: "berry", occasions: ["Birthday", "Just Because"], image: "../images/bouquet-29-fuchsia-playful-large.jpg", badge: null },
  { id: 30, name: "Vintage Mauve Rose", category: "Romantic Bouquet", filterCategory: "Bridal & Modern", price: 72.00, color: "pink", occasions: ["Anniversary", "Romance", "Sympathy"], image: "../images/bouquet-30-mauve-vintage-medium.jpg", badge: "Same-Day" },
];

const CATEGORIES = [
  { label: "All Stems", count: 30 },
  { label: "Hand-tied Bouquets", count: 10 },
  { label: "Luxury Arrangements", count: 6 },
  { label: "Dried & Boho", count: 6 },
  { label: "Bridal & Modern", count: 8 },
];

const PRICE_RANGES = [
  { id: "under-50", label: "Under $50" },
  { id: "50-75", label: "$50 - $75" },
  { id: "75-100", label: "$75 - $100" },
  { id: "100-plus", label: "$100+" },
];

const COLOR_OPTIONS = [
  { id: "pink", label: "Blush & Pink", dotClass: "pink" },
  { id: "cream", label: "Cream & White", dotClass: "cream" },
  { id: "berry", label: "Rich Berry", dotClass: "berry" },
  { id: "yellow", label: "Sunshine Yellow", dotClass: "yellow" },
  { id: "green", label: "Sage & Green", dotClass: "green" },
];

const OCCASIONS = [
  "Birthday",
  "Anniversary",
  "Romance",
  "Sympathy",
  "Just Because",
];

export default function Shop({
  products = PRODUCTS,
  loading = false,
  onNavigate,
  onSelectProduct,
  cart,
  updateCart,
}) {
  const { addToCart, addedId } = useShopCart(cart, updateCart);
  const {
    selectedCategory,
    setSelectedCategory,
    selectedPrices,
    togglePrice,
    selectedColors,
    toggleColor,
    selectedOccasions,
    toggleOccasion,
    sortBy,
    setSortBy,
    resetFilters,
    filteredProducts,
  } = useProductFilters(products);

  const hasActiveFilters =
    selectedCategory !== "All Stems" ||
    selectedPrices.length > 0 ||
    selectedColors.length > 0 ||
    selectedOccasions.length > 0;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate("home");
            }}
          >
            Home
          </a>
          <span className="material-symbols-outlined">chevron_right</span>
          <span className="current-page">Shop</span>
        </div>

        {/* Page Header */}
        <div className="page-header">
          <h1 className="font-serif text-3xl text-bloom-heading">
            Beautiful Collection
          </h1>
          <p>
            Hand-crafted arrangements and beautiful gifts designed with artistic
            grace, celebrating nature's most exquisite fleeting blooms.
          </p>
        </div>

        {/* Shop Layout (Sidebar + Products) */}
        <div className="shop-layout">
          {/* Left Sidebar Filters */}
          <aside className="sidebar">
            {/* Categories */}
            <div className="filter-box">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="!mb-0">Categories</h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-medium text-[#701240] underline hover:opacity-80 cursor-pointer"
                  >
                    Reset all
                  </button>
                )}
              </div>
              <ul className="category-list">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.label;
                  return (
                    <li key={cat.label}>
                      <a
                        href={`#${cat.label}`}
                        className={isActive ? "active-cat" : ""}
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedCategory(cat.label);
                        }}
                      >
                        <span>{cat.label}</span>
                        <span
                          className={`count-pill ${isActive ? "active-pill" : ""}`}
                        >
                          {cat.count}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Price Range */}
            <div className="filter-box">
              <h3>Price Range</h3>
              <div className="checkbox-list">
                {PRICE_RANGES.map((range) => (
                  <label key={range.id}>
                    <input
                      type="checkbox"
                      checked={selectedPrices.includes(range.id)}
                      onChange={() => togglePrice(range.id)}
                    />
                    <span>{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="filter-box">
              <h3>Color Palette</h3>
              <div className="color-tags">
                {COLOR_OPTIONS.map((color) => {
                  const isSelected = selectedColors.includes(color.id);
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => toggleColor(color.id)}
                      className={`color-btn transition-all ${
                        isSelected
                          ? "!border-[#701240] !bg-[#ffd9e3]/50 font-semibold"
                          : ""
                      }`}
                    >
                      <span className={`dot ${color.dotClass}`}></span>{" "}
                      {color.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Occasion */}
            <div className="filter-box">
              <h3>Occasion</h3>
              <div className="checkbox-list">
                {OCCASIONS.map((occasion) => (
                  <label key={occasion}>
                    <input
                      type="checkbox"
                      checked={selectedOccasions.includes(occasion)}
                      onChange={() => toggleOccasion(occasion)}
                    />
                    <span>{occasion}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Products Area */}
          <section className="products-section">
            {/* Top Bar */}
            <div className="top-bar">
              <p>
                Showing{" "}
                <strong>
                  {filteredProducts.length === 0 ? 0 : 1}–{filteredProducts.length}
                </strong>{" "}
                of <strong>{products.length}</strong> botanical items
              </p>

              <div className="sort-box">
                <label htmlFor="sort">Sort by:</label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="Featured">Featured</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                  <option value="Newest Arrivals">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Product Grid or Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <h3 className="font-serif text-2xl text-[#701240] mb-2">
                  No matching bouquets found
                </h3>
                <p className="text-[#544247] mb-6">
                  Try clearing one or more filters to explore more of our
                  botanical collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="add-btn !inline-flex !px-6 !py-3"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => {
                  const isAdded = addedId === product.id;

                  return (
                    <div className="product-card" key={product.id}>
  <div
    className="card-image cursor-pointer"
    onClick={() => onSelectProduct && onSelectProduct(product)}
  >
    <img src={product.image} alt={product.name} />
    {product.badge && (
      <span className="badge">{product.badge}</span>
    )}
      </div>
      <div className="card-body">
      <p className="card-category">{product.category}</p>
       <h3
        className="card-title cursor-pointer hover:text-[#701240] transition-colors"
        onClick={() => onSelectProduct && onSelectProduct(product)}
       >
        {product.name}
        </h3>
    <div className="card-footer">
                          <span className="price">
                            ${product.price.toFixed(2)}
                          </span>
                          <button
                            className="add-btn"
                            type="button"
                            onClick={() => addToCart(product)}
                          >
                            <span className="material-symbols-outlined">
                              {isAdded ? "check" : "shopping_bag"}
                            </span>
                            {isAdded ? "Added!" : "Quick Add"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}