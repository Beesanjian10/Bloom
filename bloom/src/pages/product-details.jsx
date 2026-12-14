import "../css/global.css";
import "../css/product-details.css";
import { PRODUCTS } from "../data/products";
import { useProductDetails, SIZE_OPTIONS } from "../hooks/useProductDetails";
import { useShopCart } from "../hooks/useShopCart";

export default function ProductDetails({
  product = PRODUCTS[1],
  onNavigate,
  onSelectProduct,
  cart,
  updateCart,
}) {
  const {
    galleryImages,
    activeImage,
    setActiveImage,
    selectedSize,
    setSelectedSize,
    currentPrice,
    quantity,
    decreaseQty,
    increaseQty,
    isWishlisted,
    setIsWishlisted,
    activeTab,
    setActiveTab,
    isAdded,
    addConfiguredToCart,
    relatedProducts,
  } = useProductDetails(product, PRODUCTS, cart, updateCart);

  const { addToCart: quickAddRelated, addedId: relatedAddedId } = useShopCart(
    cart,
    updateCart
  );

  const stemsList = product.stems || [
    "Fresh Seasonal Garden Roses",
    "Heirloom Focal Blooms",
    "Delicate Filler Stems",
    "Fragrant Silver Dollar Eucalyptus",
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate && onNavigate("home");
            }}
          >
            Home
          </a>
          <span>/</span>
          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault();
              onNavigate && onNavigate("shop");
            }}
          >
            Shop
          </a>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="current-page">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <section className="product-section">
          {/* Left Side: Product Photos */}
          <div className="product-gallery">
            <div className="main-image-box">
              <img
                id="main-product-image"
                src={activeImage}
                alt={product.name}
              />
              <span className="signature-badge">
                {product.badge || "Signature Arrangement"}
              </span>
            </div>

            <div className="thumbnail-row">
              {galleryImages.map((imgSrc, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(imgSrc)}
                  className={`thumb-btn ${
                    activeImage === imgSrc ? "active-thumb" : ""
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} view ${index + 1}`}
                  />
                </button>
              ))}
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

            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">${currentPrice.toFixed(2)}</p>

            <p className="product-desc">
              {product.description ||
                `A dreamy, hand-tied ${product.category.toLowerCase()} crafted with fresh seasonal stems and fragrant eucalyptus. Wrapped in crisp artisanal paper and finished with a berry silk ribbon.`}
            </p>

            {/* Fun Facts Box */}
            <div className="fun-fact-box">
              <p>
                <strong>Floral Meaning:</strong>{" "}
                {product.floralMeaning ||
                  "Selected blooms symbolizing sweet admiration, warmth, and timeless grace."}
              </p>
              <p>
                <strong>Scent Profile:</strong>{" "}
                {product.scentProfile ||
                  "Light, sweet botanical notes with a fresh hint of eucalyptus."}
              </p>
            </div>

            {/* Size Selector */}
            <div className="size-section">
              <div className="size-header">
                <span className="size-label">Select Size</span>
                <a
                  href="#care-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate && onNavigate("care-guide");
                  }}
                  className="size-guide"
                >
                  Size Guide
                </a>
              </div>

              <div className="size-options">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${
                      selectedSize.id === size.id ? "active-size" : ""
                    }`}
                  >
                    <span className="size-name">{size.label}</span>
                    <span className="size-sub">{size.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="cart-actions">
              <div className="qty-box">
                <button
                  type="button"
                  onClick={decreaseQty}
                  className="qty-btn"
                  aria-label="Decrease quantity"
                >
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="qty-number">{quantity}</span>
                <button
                  type="button"
                  onClick={increaseQty}
                  className="qty-btn"
                  aria-label="Increase quantity"
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>

              <button
                type="button"
                onClick={addConfiguredToCart}
                className="add-cart-btn"
              >
                <span className="material-symbols-outlined">
                  {isAdded ? "check" : "shopping_bag"}
                </span>
                {isAdded
                  ? "Added to Cart!"
                  : `Add to Cart — $${(currentPrice * quantity).toFixed(2)}`}
              </button>

              <button
                type="button"
                onClick={() => setIsWishlisted((prev) => !prev)}
                className={`wishlist-btn ${
                  isWishlisted ? "!text-[#701240] !border-[#701240] !bg-[#ffd9e3]/40" : ""
                }`}
                aria-label="Add to Wishlist"
              >
                <span
                  className="material-symbols-outlined"
                  style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  favorite
                </span>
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
            <button
              type="button"
              onClick={() => setActiveTab("description")}
              className={`tab-btn ${
                activeTab === "description" ? "active-tab" : ""
              }`}
            >
              Description &amp; Ingredients
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("care")}
              className={`tab-btn ${activeTab === "care" ? "active-tab" : ""}`}
            >
              Care Guide
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("delivery")}
              className={`tab-btn ${
                activeTab === "delivery" ? "active-tab" : ""
              }`}
            >
              Delivery Information
            </button>
          </div>

          {activeTab === "description" && (
            <div className="tab-content">
              <h2 className="tab-heading">An Ode to Timeless Romance</h2>
              <p className="tab-intro">
                {product.name} is arranged by hand so every stem has room to
                open and breathe. We pick each bloom right before it peaks so
                you can watch the petals slowly unfurl over the week.
              </p>

              <div className="details-cards">
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">
                      local_florist
                    </span>
                    Featured Stems
                  </h4>
                  <ul>
                    {stemsList.map((stem, idx) => (
                      <li key={idx}>{stem}</li>
                    ))}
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
                    <li>Keep away from direct sunlight and ripening fruit</li>
                    <li>Mist the eucalyptus gently to keep it fragrant</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "care" && (
            <div className="tab-content">
              <h2 className="tab-heading">Keeping Your Blooms Radiant</h2>
              <p className="tab-intro">
                Follow these simple studio steps to enjoy your{" "}
                {product.name} for 7 to 10 days.
              </p>
              <div className="details-cards">
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">content_cut</span>
                    1. Fresh Cut
                  </h4>
                  <ul>
                    <li>Use clean, sharp shears to trim 1 inch at a 45° angle</li>
                    <li>Remove any leaves that fall below the waterline</li>
                  </ul>
                </div>
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">water_drop</span>
                    2. Cool Hydration
                  </h4>
                  <ul>
                    <li>Fill a clean vase two-thirds full with cool water</li>
                    <li>Stir in the included Bloom Atelier flower food</li>
                  </ul>
                </div>
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">wb_sunny</span>
                    3. Ideal Placement
                  </h4>
                  <ul>
                    <li>Display in a cool spot out of direct afternoon sun</li>
                    <li>Refresh water and re-trim stems every 48 hours</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "delivery" && (
            <div className="tab-content">
              <h2 className="tab-heading">Hand-Delivered With Care</h2>
              <p className="tab-intro">
                Every arrangement travels in a hydrated aqua-pack inside our
                signature protective carrier box.
              </p>
              <div className="details-cards">
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">schedule</span>
                    Same-Day Courier
                  </h4>
                  <ul>
                    <li>Order by 2:00 PM for same-day local hand delivery</li>
                    <li>Real-time SMS tracking once your courier departs</li>
                  </ul>
                </div>
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">inventory_2</span>
                    Hydration Guarantee
                  </h4>
                  <ul>
                    <li>Stems remain in water throughout transit</li>
                    <li>7-day freshness promise from the moment of arrival</li>
                  </ul>
                </div>
                <div className="detail-card">
                  <h4>
                    <span className="material-symbols-outlined">edit_note</span>
                    Gift Messaging
                  </h4>
                  <ul>
                    <li>Printed on textured cotton stationery</li>
                    <li>No pricing information is ever included in gift orders</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* You May Also Like Section */}
        <section className="related-section">
          <div className="related-header">
            <div>
              <span className="atelier-tag">Curated Selections</span>
              <h2 className="related-title">You May Also Like</h2>
            </div>
            <a
              href="#shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate && onNavigate("shop");
              }}
              className="view-all-link"
            >
              View Full Collection
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>

          <div className="related-grid">
            {relatedProducts.map((item) => {
              const isRelatedAdded = relatedAddedId === item.id;
              return (
                <div className="related-card" key={item.id}>
                  <div
                    className="related-img-box cursor-pointer"
                    onClick={() => onSelectProduct && onSelectProduct(item)}
                  >
                    <img src={item.image} alt={item.name} />
                    <button
                      type="button"
                      onClick={(e) => e.stopPropagation()}
                      className="card-heart"
                      aria-label="Save to Wishlist"
                    >
                      <span className="material-symbols-outlined">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="related-body">
                    <p className="related-cat">{item.category}</p>
                    <h3
                      className="related-name cursor-pointer hover:text-[#701240] transition-colors"
                      onClick={() => onSelectProduct && onSelectProduct(item)}
                    >
                      {item.name}
                    </h3>
                    <p className="related-note">
                      Hand-crafted botanical arrangement from our seasonal studio.
                    </p>
                    <div className="related-footer">
                      <span className="related-price">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => quickAddRelated(item)}
                        className="quick-add-btn"
                      >
                        {isRelatedAdded ? "Added!" : "Quick Add"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}