import "../css/global.css";
import "../css/custom-boquet.css";

export default function CustomBouquet() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Shared Navbar (Injected by main.js) */}
      <div id="navbar"></div>

      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Top Header & Progress Bar */}
        <div className="quiz-header" id="quiz-header">
          <div className="step-tracker">
            <span className="step-badge">
              Step <span id="current-step-num">1</span> of 4
            </span>
            <span className="step-subtitle" id="step-title-tracker">
              Build Your Own Custom Arrangement
            </span>
          </div>

          <h1 className="page-title">Craft Your Bespoke Arrangement</h1>
          <p className="page-desc">
            Allow our master florists to translate your sentiment into a living
            work of art, hand-tied with fresh seasonal stems.
          </p>

          <div className="progress-bar">
            <div className="progress-fill" id="progress-bar-fill"></div>
          </div>
        </div>

        {/* Custom Bouquet Builder Form */}
        <form className="quiz-container" id="quiz-container">
          {/* STEP 1: Occasion & Mood */}
          <section className="quiz-step" data-step="1">
            <h2 className="step-heading">
              1. What is the occasion or mood for your bespoke bouquet?
            </h2>

            <div className="occasion-grid">
              <label className="choice-card">
                <input
                  type="radio"
                  name="occasion"
                  value="Romance & Anniversaries"
                  defaultChecked
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-08-red-classic-large.jpg"
                      alt="Romance & Anniversaries"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Romance &amp; Anniversaries</h3>
                    <p>
                      Deep, passionate hues and velvety textures designed to
                      sweep them off their feet.
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Mood</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>

              <label className="choice-card">
                <input
                  type="radio"
                  name="occasion"
                  value="Joyful Celebration"
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-04-yellow-sunny-large.jpg"
                      alt="Joyful Celebration"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Joyful Celebration</h3>
                    <p>
                      Brimming with bright energy, cheerful palettes, and
                      exuberant life for milestones.
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Mood</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>

              <label className="choice-card">
                <input
                  type="radio"
                  name="occasion"
                  value="Sympathy & Grace"
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-06-white-bridal-large.jpg"
                      alt="Sympathy & Grace"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Sympathy &amp; Grace</h3>
                    <p>
                      Serene, comforting whites and soft ivories offering quiet
                      elegance and solace.
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Mood</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>

              <label className="choice-card">
                <input
                  type="radio"
                  name="occasion"
                  value="Everyday Elegance"
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-22-peach-soft-large.jpg"
                      alt="Everyday Elegance"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Everyday Elegance</h3>
                    <p>
                      Effortless style to elevate home sanctuaries and bring
                      natural calm indoors.
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Mood</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </section>

          {/* STEP 2: Favorite Flowers */}
          <section className="quiz-step" data-step="2">
            <h2 className="step-heading">
              2. Select your preferred hero floral varieties (Choose up to 3)
            </h2>

            <div className="flower-grid">
              <label className="flower-card">
                <input
                  type="checkbox"
                  name="flowers"
                  value="Garden Roses"
                  defaultChecked
                />
                <div className="flower-inner">
                  <div className="flower-img">
                    <img
                      src="../images/bouquet-02-pink-romantic-medium.jpg"
                      alt="Garden Roses"
                    />
                    <span className="flower-check">
                      <span className="material-symbols-outlined">check</span>
                    </span>
                  </div>
                  <div className="flower-text">
                    <h3>Garden Roses</h3>
                    <p>Classic &amp; Lush</p>
                  </div>
                </div>
              </label>

              <label className="flower-card">
                <input type="checkbox" name="flowers" value="Peonies" />
                <div className="flower-inner">
                  <div className="flower-img">
                    <img
                      src="../images/bouquet-03-burgundy-moody-large.jpg"
                      alt="Peonies"
                    />
                    <span className="flower-check">
                      <span className="material-symbols-outlined">check</span>
                    </span>
                  </div>
                  <div className="flower-text">
                    <h3>Peonies</h3>
                    <p>Voluptuous &amp; Soft</p>
                  </div>
                </div>
              </label>

              <label className="flower-card">
                <input type="checkbox" name="flowers" value="French Tulips" />
                <div className="flower-inner">
                  <div className="flower-img">
                    <img
                      src="../images/bouquet-05-pastel-airy-medium.jpg"
                      alt="French Tulips"
                    />
                    <span className="flower-check">
                      <span className="material-symbols-outlined">check</span>
                    </span>
                  </div>
                  <div className="flower-text">
                    <h3>French Tulips</h3>
                    <p>Graceful &amp; Tall</p>
                  </div>
                </div>
              </label>

              <label className="flower-card">
                <input type="checkbox" name="flowers" value="Ranunculus" />
                <div className="flower-inner">
                  <div className="flower-img">
                    <img
                      src="../images/bouquet-14-coral-romantic-large.jpg"
                      alt="Ranunculus"
                    />
                    <span className="flower-check">
                      <span className="material-symbols-outlined">check</span>
                    </span>
                  </div>
                  <div className="flower-text">
                    <h3>Ranunculus</h3>
                    <p>Textured &amp; Intricate</p>
                  </div>
                </div>
              </label>

              <label className="flower-card">
                <input type="checkbox" name="flowers" value="Hydrangeas" />
                <div className="flower-inner">
                  <div className="flower-img">
                    <img
                      src="../images/bouquet-10-blue-serene-large.jpg"
                      alt="Hydrangeas"
                    />
                    <span className="flower-check">
                      <span className="material-symbols-outlined">check</span>
                    </span>
                  </div>
                  <div className="flower-text">
                    <h3>Hydrangeas</h3>
                    <p>Cloud-like &amp; Full</p>
                  </div>
                </div>
              </label>
            </div>
          </section>

          {/* STEP 3: Color Palette */}
          <section className="quiz-step" data-step="3">
            <h2 className="step-heading">
              3. Choose your harmonious color palette
            </h2>

            <div className="palette-grid">
              <label className="palette-card">
                <input
                  type="radio"
                  name="palette"
                  value="Blush & Ivory"
                  defaultChecked
                />
                <div className="palette-inner">
                  <div className="swatch swatch-blush">
                    <div className="swatch-dot dot-blush"></div>
                  </div>
                  <h3>Blush &amp; Ivory</h3>
                  <p>
                    Soft romantic whispers of pink and clean porcelain tones.
                  </p>
                </div>
              </label>

              <label className="palette-card">
                <input
                  type="radio"
                  name="palette"
                  value="Deep Berry & Burgundy"
                />
                <div className="palette-inner">
                  <div className="swatch swatch-berry">
                    <div className="swatch-dot dot-berry"></div>
                  </div>
                  <h3>Deep Berry</h3>
                  <p>
                    Dramatic wine tones, plum, and rich velvety cabernet
                    accents.
                  </p>
                </div>
              </label>

              <label className="palette-card">
                <input
                  type="radio"
                  name="palette"
                  value="Sunshine & Peach"
                />
                <div className="palette-inner">
                  <div className="swatch swatch-sunshine">
                    <div className="swatch-dot dot-sunshine"></div>
                  </div>
                  <h3>Sunshine &amp; Peach</h3>
                  <p>
                    Warm golden hour radiance with apricot and buttercream.
                  </p>
                </div>
              </label>

              <label className="palette-card">
                <input
                  type="radio"
                  name="palette"
                  value="Botanical Sage & White"
                />
                <div className="palette-inner">
                  <div className="swatch swatch-sage">
                    <div className="swatch-dot dot-sage"></div>
                  </div>
                  <h3>Sage &amp; White</h3>
                  <p>
                    Organic eucalyptus foliage paired with pristine garden
                    whites.
                  </p>
                </div>
              </label>

              <label className="palette-card">
                <input type="radio" name="palette" value="Atelier Noir" />
                <div className="palette-inner">
                  <div className="swatch swatch-noir">
                    <div className="swatch-dot dot-noir"></div>
                  </div>
                  <h3>Atelier Noir</h3>
                  <p>
                    Moody contrast with midnight foliage and striking pink
                    blooms.
                  </p>
                </div>
              </label>
            </div>
          </section>

          {/* STEP 4: Finishing Touches / Vessel */}
          <section className="quiz-step" data-step="4">
            <h2 className="step-heading">
              4. Select your finishing touches and vessel
            </h2>

            <div className="vessel-grid">
              <label className="choice-card">
                <input
                  type="radio"
                  name="vessel"
                  value="Artisan Ribbed Glass Vase"
                  defaultChecked
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-11-white-modern-medium.jpg"
                      alt="Artisan Ribbed Glass Vase"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Artisan Ribbed Glass Vase</h3>
                    <p>
                      Heavy recycled glassware crafted to showcase stems from
                      root to blossom (+ $22.00)
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Vessel</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>

              <label className="choice-card">
                <input
                  type="radio"
                  name="vessel"
                  value="Matte Cream Ceramic Urn"
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-25-ivory-earthy-medium.jpg"
                      alt="Matte Cream Ceramic Urn"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Matte Cream Ceramic Urn</h3>
                    <p>
                      Studio-thrown ceramic vessel with a soft eggshell glaze
                      for timeless composure (+ $35.00)
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Vessel</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>

              <label className="choice-card">
                <input
                  type="radio"
                  name="vessel"
                  value="Signature Kraft Paper & Silk Ribbon"
                />
                <div className="card-inner">
                  <div className="card-img">
                    <img
                      src="../images/bouquet-21-blush-boho-large.jpg"
                      alt="Signature Kraft Paper & Silk Ribbon"
                    />
                  </div>
                  <div className="card-text">
                    <h3>Artisanal Wrap &amp; Silk Ribbon</h3>
                    <p>
                      Hand-tied in French kraft paper and finished with our
                      signature berry satin ribbon (Included)
                    </p>
                    <div className="card-bottom">
                      <span className="select-label">Select Wrap</span>
                      <span className="material-symbols-outlined check-icon">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </section>

          {/* Personal Note & Submit Bar */}
          <div className="summary-bar">
            <div className="note-box">
              <label htmlFor="card-note">
                Complimentary Card Message (Optional)
              </label>
              <input
                type="text"
                id="card-note"
                placeholder="Write a sweet note to include with your bouquet..."
              />
            </div>

            <div className="submit-area">
              <div className="estimated-price">
                <span>Estimated Total</span>
                <strong>$95.00</strong>
              </div>
              <button type="submit" className="submit-btn">
                <span className="material-symbols-outlined">shopping_bag</span>
                Add Custom Bouquet
              </button>
            </div>
          </div>
        </form>
      </main>

      {/* Shared Footer (Injected by main.js) */}
      <div id="footer"></div>
    </div>
  );
}