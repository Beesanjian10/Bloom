import "../css/global.css";
import "../css/product-details.css";



export default function ProductDetails() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Shared Navbar (Injected by main.js) */}
      <div id="navbar"></div>

      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a href="#">Home</a>
          <span>/</span>
          <a href="shop.html">Shop</a>
          <span>/</span>
          <a href="#">Romantic Bouquets</a>
          <span>/</span>
          <span className="current-page">The Blush Reverie</span>
        </nav>

        {/* Main Product Section */}
        <section className="product-section">
          {/* Left Side: Product Photos */}
          <div className="product-gallery">
            <div className="main-image-box">
              <img
                id="main-product-image"
                src="../images/bouquet-02-pink-romantic-medium.jpg"
                alt="The Blush Reverie Bouquet"
              />
              <span className="signature-badge">Signature Arrangement</span>
            </div>

            <div className="thumbnail-row">
              <button type="button" className="thumb-btn active-thumb">
                <img
                  src="../images/bouquet-02-pink-romantic-medium.jpg"
                  alt="The Blush Reverie Front View"
                />
              </button>
              <button type="button" className="thumb-btn">
                <img
                  src="../images/bouquet-05-pastel-airy-medium.jpg"
                  alt="Soft Pastel Petals Close Up"
                />
              </button>
              <button type="button" className="thumb-btn">
                <img
                  src="../images/bouquet-21-blush-boho-large.jpg"
                  alt="Blush Bouquet Detail"
                />
              </button>
              <button type="button" className="thumb-btn">
                <img
                  src="../images/bouquet-30-mauve-vintage-medium.jpg"
                  alt="Vintage Rose Stem Detail"
                />
              </button>
            </div>
          </div>

          {/* Right Side: Product Info & Purchase Box */}
          <div className="product-info">
            <div className="info-top">
              <span className="atelier-tag">Botanical Atelier Signature</span>
              <div className="rating-box">
                <span className="material-symbols-outlined star-icon">star</span>
                <span className="material-symbols-outlined star-icon">star</span>
                <span className="material-symbols-outlined star-icon">star</span>
                <span className="material-symbols-outlined star-icon">star</span>
                <span className="material-symbols-outlined star-icon">star</span>
                <span className="rating-text">5.0 (184 reviews)</span>
              </div>
            </div>

            <h1 className="product-title">The Blush Reverie</h1>
            <p className="product-price">$68.00</p>

            <p className="product-desc">
              A dreamy, hand-tied bouquet made with soft blush garden roses,
              fluffy pink peonies, delicate spray roses, and fragrant silver
              dollar eucalyptus. Wrapped in crisp artisanal paper and finished
              with a berry silk ribbon.
            </p>

            {/* Fun Facts Box */}
            <div className="fun-fact-box">
              <p>
                <strong>Floral Meaning:</strong> Blush roses symbolize sweet
                admiration, grace, and joy — making this bouquet a favorite for
                anniversaries, birthdays, and "just because" surprises.
              </p>
              <p>
                <strong>Scent Profile:</strong> Light, sweet rosewater with a
                fresh hint of eucalyptus.
              </p>
            </div>

            {/* Size Selector */}
            <div className="size-section">
              <div className="size-header">
                <span className="size-label">Select Size</span>
                <a href="#" className="size-guide">
                  Size Guide
                </a>
              </div>

              <div className="size-options">
                <button type="button" className="size-btn active-size">
                  <span className="size-name">Standard</span>
                  <span className="size-sub">Shown (14 stems)</span>
                </button>
                <button type="button" className="size-btn">
                  <span className="size-name">Deluxe</span>
                  <span className="size-sub">+$25.00 (20 stems)</span>
                </button>
                <button type="button" className="size-btn">
                  <span className="size-name">Grand</span>
                  <span className="size-sub">+$50.00 (28 stems)</span>
                </button>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="cart-actions">
              <div className="qty-box">
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Decrease quantity"
                >
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="qty-number">1</span>
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Increase quantity"
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>

              <button type="button" className="add-cart-btn">
                <span className="material-symbols-outlined">shopping_bag</span>
                Add to Cart
              </button>

              <button
                type="button"
                className="wishlist-btn"
                aria-label="Add to Wishlist"
              >
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>

            {/* Delivery & Perks */}
            <div className="perks-list">
              <div className="perk-item">
                <div className="perk-icon">
                  <span className="material-symbols-outlined">
                    local_shipping
                  </span>
                </div>
                <div>
                  <p className="perk-title">Same-Day Delivery Available</p>
                  <p className="perk-text">
                    Order within 4 hrs 12 mins for hand delivery today.
                  </p>
                </div>
              </div>

              <div className="perk-item">
                <div className="perk-icon">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <div>
                  <p className="perk-title">7-Day Freshness Guarantee</p>
                  <p className="perk-text">
                    Cut fresh every morning from local sustainable farms.
                  </p>
                </div>
              </div>

              <div className="perk-item">
                <div className="perk-icon">
                  <span className="material-symbols-outlined">card_giftcard</span>
                </div>
                <div>
                  <p className="perk-title">Complimentary Handwritten Note</p>
                  <p className="perk-text">
                    Add a personal message on our thick cotton card at checkout.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details & Tabs Section */}
        <section className="details-tabs-section">
          <div className="tab-headers">
            <button type="button" className="tab-btn active-tab">
              Description &amp; Ingredients
            </button>
            <button type="button" className="tab-btn">
              Care Guide
            </button>
            <button type="button" className="tab-btn">
              Delivery Information
            </button>
          </div>

          <div className="tab-content">
            <h2 className="tab-heading">An Ode to Timeless Romance</h2>
            <p className="tab-intro">
              The Blush Reverie is arranged by hand so every stem has room to
              open and breathe. We pick each bloom right before it peaks so you
              can watch the petals slowly unfurl over the week.
            </p>

            <div className="details-cards">
              <div className="detail-card">
                <h4>
                  <span className="material-symbols-outlined">local_florist</span>
                  Featured Stems
                </h4>
                <ul>
                  <li>Blush David Austin Garden Roses</li>
                  <li>Soft Pink Heirloom Peonies</li>
                  <li>Miniature Spray Roses</li>
                  <li>Silver Dollar &amp; Seeded Eucalyptus</li>
                </ul>
              </div>

              <div className="detail-card">
                <h4>
                  <span className="material-symbols-outlined">eco</span>
                  Presentation &amp; Finish
                </h4>
                <ul>
                  <li>Hand-tied with organic cotton twine</li>
                  <li>Wrapped in biodegradable French kraft paper</li>
                  <li>Finished with a satin berry ribbon</li>
                  <li>Includes flower food &amp; hydration wrap</li>
                </ul>
              </div>

              <div className="detail-card">
                <h4>
                  <span className="material-symbols-outlined">water_drop</span>
                  Quick Care Tips
                </h4>
                <ul>
                  <li>
                    Trim stems 1 inch at an angle before placing in water
                  </li>
                  <li>Change to cool, fresh water every 2 days</li>
                  <li>
                    Keep away from direct sunlight and ripening fruit
                  </li>
                  <li>Mist the eucalyptus gently to keep it fragrant</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* You May Also Like Section */}
        <section className="related-section">
          <div className="related-header">
            <div>
              <span className="atelier-tag">Curated Selections</span>
              <h2 className="related-title">You May Also Like</h2>
            </div>
            <a href="shop.html" className="view-all-link">
              View Full Collection
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>

          <div className="related-grid">
            {/* Related Product 1 */}
            <div className="related-card">
              <div className="related-img-box">
                <img
                  src="../images/bouquet-14-coral-romantic-large.jpg"
                  alt="Dawn Coral Ranunculus"
                />
                <button
                  type="button"
                  className="card-heart"
                  aria-label="Save to Wishlist"
                >
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="related-body">
                <p className="related-cat">Romantic Bouquet</p>
                <h3 className="related-name">Dawn Coral Ranunculus</h3>
                <p className="related-note">
                  Warm coral petals that glow like a summer sunrise.
                </p>
                <div className="related-footer">
                  <span className="related-price">$90.00</span>
                  <button type="button" className="quick-add-btn">
                    Quick Add
                  </button>
                </div>
              </div>
            </div>

            {/* Related Product 2 */}
            <div className="related-card">
              <div className="related-img-box">
                <img
                  src="../images/bouquet-03-burgundy-moody-large.jpg"
                  alt="Midnight Velvet Peony"
                />
                <button
                  type="button"
                  className="card-heart"
                  aria-label="Save to Wishlist"
                >
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="related-body">
                <p className="related-cat">Luxury Arrangement</p>
                <h3 className="related-name">Midnight Velvet Peony</h3>
                <p className="related-note">
                  Deep burgundy blooms for dramatic evening dinners.
                </p>
                <div className="related-footer">
                  <span className="related-price">$115.00</span>
                  <button type="button" className="quick-add-btn">
                    Quick Add
                  </button>
                </div>
              </div>
            </div>

            {/* Related Product 3 */}
            <div className="related-card">
              <div className="related-img-box">
                <img
                  src="../images/bouquet-15-green-botanical-large.jpg"
                  alt="Emerald Garden Foliage"
                />
                <button
                  type="button"
                  className="card-heart"
                  aria-label="Save to Wishlist"
                >
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="related-body">
                <p className="related-cat">Botanical Greens</p>
                <h3 className="related-name">Emerald Garden Foliage</h3>
                <p className="related-note">
                  Crisp, spa-like greenery that stays fresh for weeks.
                </p>
                <div className="related-footer">
                  <span className="related-price">$78.00</span>
                  <button type="button" className="quick-add-btn">
                    Quick Add
                  </button>
                </div>
              </div>
            </div>

            {/* Related Product 4 */}
            <div className="related-card">
              <div className="related-img-box">
                <img
                  src="../images/bouquet-04-yellow-sunny-large.jpg"
                  alt="Golden Sunrise Bunch"
                />
                <button
                  type="button"
                  className="card-heart"
                  aria-label="Save to Wishlist"
                >
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="related-body">
                <p className="related-cat">Seasonal Collection</p>
                <h3 className="related-name">Golden Sunrise Bunch</h3>
                <p className="related-note">
                  Bright yellow stems guaranteed to cheer up any room.
                </p>
                <div className="related-footer">
                  <span className="related-price">$82.00</span>
                  <button type="button" className="quick-add-btn">
                    Quick Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Shared Footer (Injected by main.js) */}
      <div id="footer"></div>
    </div>
  );
}