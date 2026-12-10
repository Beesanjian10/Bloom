import "../css/global.css";
import "../css/shop.css";



export default function Shop() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      

      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <a href="#">Home</a>
          <span className="material-symbols-outlined">chevron_right</span>
          <span className="current-page">Shop</span>
        </div>

        {/* Page Header */}
        <div className="page-header">
          <h1 className="font-serif text-3xl text-bloom-heading">
            Botanical Collection
          </h1>
          <p>
            Hand-crafted arrangements and botanical gifts designed with artistic
            grace, celebrating nature's most exquisite fleeting blooms.
          </p>
        </div>

        {/* Shop Layout (Sidebar + Products) */}
        <div className="shop-layout">
          {/* Left Sidebar Filters */}
          <aside className="sidebar">
            {/* Categories */}
            <div className="filter-box">
              <h3>Categories</h3>
              <ul className="category-list">
                <li>
                  <a href="#" className="active-cat">
                    <span>All Stems</span>
                    <span className="count-pill active-pill">30</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <span>Hand-tied Bouquets</span>
                    <span className="count-pill">10</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <span>Luxury Arrangements</span>
                    <span className="count-pill">6</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <span>Dried &amp; Boho</span>
                    <span className="count-pill">6</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <span>Bridal &amp; Modern</span>
                    <span className="count-pill">8</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Price Range */}
            <div className="filter-box">
              <h3>Price Range</h3>
              <div className="checkbox-list">
                <label>
                  <input type="checkbox" />
                  <span>Under $50</span>
                </label>
                <label>
                  <input type="checkbox" defaultChecked />
                  <span>$50 - $75</span>
                </label>
                <label>
                  <input type="checkbox" />
                  <span>$75 - $100</span>
                </label>
                <label>
                  <input type="checkbox" />
                  <span>$100+</span>
                </label>
              </div>
            </div>

            {/* Color Palette */}
            <div className="filter-box">
              <h3>Color Palette</h3>
              <div className="color-tags">
                <button type="button" className="color-btn">
                  <span className="dot pink"></span> Blush &amp; Pink
                </button>
                <button type="button" className="color-btn">
                  <span className="dot cream"></span> Cream &amp; White
                </button>
                <button type="button" className="color-btn">
                  <span className="dot berry"></span> Rich Berry
                </button>
                <button type="button" className="color-btn">
                  <span className="dot yellow"></span> Sunshine Yellow
                </button>
                <button type="button" className="color-btn">
                  <span className="dot green"></span> Sage &amp; Green
                </button>
              </div>
            </div>

            {/* Occasion */}
            <div className="filter-box">
              <h3>Occasion</h3>
              <div className="checkbox-list">
                <label>
                  <input type="checkbox" />
                  <span>Birthday</span>
                </label>
                <label>
                  <input type="checkbox" />
                  <span>Anniversary</span>
                </label>
                <label>
                  <input type="checkbox" />
                  <span>Romance</span>
                </label>
                <label>
                  <input type="checkbox" />
                  <span>Sympathy</span>
                </label>
                <label>
                  <input type="checkbox" />
                  <span>Just Because</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Right Products Area */}
          <section className="products-section">
            {/* Top Bar */}
            <div className="top-bar">
              <p>
                Showing <strong>1–30</strong> of <strong>30</strong> botanical
                items
              </p>

              <div className="sort-box">
                <label htmlFor="sort">Sort by:</label>
                <select id="sort">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="product-grid">
              {/* Product 1 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-01-yellow-rustic-small.jpg"
                    alt="Sunny Meadow Petite"
                  />
                  <span className="badge">Bestseller</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Rustic Bouquet</p>
                  <h3 className="card-title">Sunny Meadow Petite</h3>
                  <div className="card-footer">
                    <span className="price">$42.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 2 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-02-pink-romantic-medium.jpg"
                    alt="The Blush Reverie"
                  />
                  <span className="badge">Bestseller</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Romantic Bouquet</p>
                  <h3 className="card-title">The Blush Reverie</h3>
                  <div className="card-footer">
                    <span className="price">$68.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 3 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-03-burgundy-moody-large.jpg"
                    alt="Midnight Velvet Peony"
                  />
                  <span className="badge">Limited Edition</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Luxury Arrangement</p>
                  <h3 className="card-title">Midnight Velvet Peony</h3>
                  <div className="card-footer">
                    <span className="price">$115.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 4 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-04-yellow-sunny-large.jpg"
                    alt="Golden Sunrise Bunch"
                  />
                  <span className="badge">Same-Day</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Seasonal Collection</p>
                  <h3 className="card-title">Golden Sunrise Bunch</h3>
                  <div className="card-footer">
                    <span className="price">$82.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 5 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-05-pastel-airy-medium.jpg"
                    alt="Spring Breeze Pastel"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Hand-tied Bouquet</p>
                  <h3 className="card-title">Spring Breeze Pastel</h3>
                  <div className="card-footer">
                    <span className="price">$64.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 6 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-06-white-bridal-large.jpg"
                    alt="Ivory Grace Bridal"
                  />
                  <span className="badge">Limited Edition</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Bridal Collection</p>
                  <h3 className="card-title">Ivory Grace Bridal</h3>
                  <div className="card-footer">
                    <span className="price">$125.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 7 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-07-terracotta-boho-medium.jpg"
                    alt="Desert Sunset Boho"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Dried &amp; Boho</p>
                  <h3 className="card-title">Desert Sunset Boho</h3>
                  <div className="card-footer">
                    <span className="price">$70.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 8 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-08-red-classic-large.jpg"
                    alt="Classic Crimson Roses"
                  />
                  <span className="badge">Bestseller</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Romance Collection</p>
                  <h3 className="card-title">Classic Crimson Roses</h3>
                  <div className="card-footer">
                    <span className="price">$98.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 9 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-09-tropical-vibrant-large.jpg"
                    alt="Island Paradise Mix"
                  />
                  <span className="badge">New</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Exotic Stems</p>
                  <h3 className="card-title">Island Paradise Mix</h3>
                  <div className="card-footer">
                    <span className="price">$92.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 10 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-10-blue-serene-large.jpg"
                    alt="Ocean Mist Hydrangea"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Seasonal Collection</p>
                  <h3 className="card-title">Ocean Mist Hydrangea</h3>
                  <div className="card-footer">
                    <span className="price">$88.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 11 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-11-white-modern-medium.jpg"
                    alt="Pure White Elegance"
                  />
                  <span className="badge">Same-Day</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Modern Arrangement</p>
                  <h3 className="card-title">Pure White Elegance</h3>
                  <div className="card-footer">
                    <span className="price">$65.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 12 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-12-orange-autumn-large.jpg"
                    alt="Autumn Harvest Glow"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Seasonal Collection</p>
                  <h3 className="card-title">Autumn Harvest Glow</h3>
                  <div className="card-footer">
                    <span className="price">$85.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 13 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-13-lavender-whimsical-medium.jpg"
                    alt="Lavender Fields Dream"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Hand-tied Bouquet</p>
                  <h3 className="card-title">Lavender Fields Dream</h3>
                  <div className="card-footer">
                    <span className="price">$62.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 14 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-14-coral-romantic-large.jpg"
                    alt="Dawn Coral Ranunculus"
                  />
                  <span className="badge">Same-Day</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Romantic Bouquet</p>
                  <h3 className="card-title">Dawn Coral Ranunculus</h3>
                  <div className="card-footer">
                    <span className="price">$90.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 15 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-15-green-botanical-large.jpg"
                    alt="Emerald Garden Foliage"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Botanical Greens</p>
                  <h3 className="card-title">Emerald Garden Foliage</h3>
                  <div className="card-footer">
                    <span className="price">$78.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 16 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-16-white-meadow-small.jpg"
                    alt="Wild Chamomile Petite"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Rustic Bouquet</p>
                  <h3 className="card-title">Wild Chamomile Petite</h3>
                  <div className="card-footer">
                    <span className="price">$45.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 17 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-17-purple-dramatic-large.jpg"
                    alt="Royal Plum Drama"
                  />
                  <span className="badge">Limited Edition</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Luxury Arrangement</p>
                  <h3 className="card-title">Royal Plum Drama</h3>
                  <div className="card-footer">
                    <span className="price">$110.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 18 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-18-lilac-calming-medium.jpg"
                    alt="Soft Lilac Whisper"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Hand-tied Bouquet</p>
                  <h3 className="card-title">Soft Lilac Whisper</h3>
                  <div className="card-footer">
                    <span className="price">$66.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 19 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-19-orange-cheerful-medium.jpg"
                    alt="Tangerine Joy Bunch"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Seasonal Collection</p>
                  <h3 className="card-title">Tangerine Joy Bunch</h3>
                  <div className="card-footer">
                    <span className="price">$58.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 20 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-20-white-minimal-medium.jpg"
                    alt="Minimalist Lily Stem"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Modern Arrangement</p>
                  <h3 className="card-title">Minimalist Lily Stem</h3>
                  <div className="card-footer">
                    <span className="price">$60.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 21 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-21-blush-boho-large.jpg"
                    alt="Blush Pampas Boho"
                  />
                  <span className="badge">Bestseller</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Dried &amp; Boho</p>
                  <h3 className="card-title">Blush Pampas Boho</h3>
                  <div className="card-footer">
                    <span className="price">$94.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 22 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-22-peach-soft-large.jpg"
                    alt="Soft Peach Sorbet"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Romantic Bouquet</p>
                  <h3 className="card-title">Soft Peach Sorbet</h3>
                  <div className="card-footer">
                    <span className="price">$86.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 23 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-23-magenta-bold-large.jpg"
                    alt="Bold Magenta Bloom"
                  />
                  <span className="badge">New</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Luxury Arrangement</p>
                  <h3 className="card-title">Bold Magenta Bloom</h3>
                  <div className="card-footer">
                    <span className="price">$96.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 24 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-24-poppy-rustic-medium.jpg"
                    alt="Countryside Poppy Mix"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Rustic Bouquet</p>
                  <h3 className="card-title">Countryside Poppy Mix</h3>
                  <div className="card-footer">
                    <span className="price">$63.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 25 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-25-ivory-earthy-medium.jpg"
                    alt="Earthy Ivory Charm"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Dried &amp; Boho</p>
                  <h3 className="card-title">Earthy Ivory Charm</h3>
                  <div className="card-footer">
                    <span className="price">$68.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 26 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-26-gold-autumn-large.jpg"
                    alt="Golden Amber Bouquet"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Seasonal Collection</p>
                  <h3 className="card-title">Golden Amber Bouquet</h3>
                  <div className="card-footer">
                    <span className="price">$89.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 27 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-27-berry-rich-large.jpg"
                    alt="Rich Berry Delight"
                  />
                  <span className="badge">Bestseller</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Luxury Arrangement</p>
                  <h3 className="card-title">Rich Berry Delight</h3>
                  <div className="card-footer">
                    <span className="price">$105.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 28 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-28-cream-bridal-large.jpg"
                    alt="Cream Satin Bridal"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Bridal Collection</p>
                  <h3 className="card-title">Cream Satin Bridal</h3>
                  <div className="card-footer">
                    <span className="price">$120.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 29 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-29-fuchsia-playful-large.jpg"
                    alt="Playful Fuchsia Pop"
                  />
                </div>
                <div className="card-body">
                  <p className="card-category">Exotic Stems</p>
                  <h3 className="card-title">Playful Fuchsia Pop</h3>
                  <div className="card-footer">
                    <span className="price">$84.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 30 */}
              <div className="product-card">
                <div className="card-image">
                  <img
                    src="../images/bouquet-30-mauve-vintage-medium.jpg"
                    alt="Vintage Mauve Rose"
                  />
                  <span className="badge">Same-Day</span>
                </div>
                <div className="card-body">
                  <p className="card-category">Romantic Bouquet</p>
                  <h3 className="card-title">Vintage Mauve Rose</h3>
                  <div className="card-footer">
                    <span className="price">$72.00</span>
                    <button className="add-btn" type="button">
                      <span className="material-symbols-outlined">
                        shopping_bag
                      </span>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      
    </div>
  );
}