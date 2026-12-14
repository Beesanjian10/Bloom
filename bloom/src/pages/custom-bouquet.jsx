import "../css/global.css";
import "../css/custom-boquet.css";
import {
  useCustomBouquet,
  OCCASIONS,
  FLOWERS,
  PALETTES,
  VESSELS,
} from "../hooks/useCustomBouquet";

export default function CustomBouquet({ onNavigate, cart, updateCart }) {
  const {
    activeStep,
    setActiveStep,
    stepSubtitle,
    progressPercent,
    occasion,
    setOccasion,
    selectedFlowers,
    toggleFlower,
    limitWarning,
    palette,
    setPalette,
    vessel,
    setVessel,
    cardNote,
    setCardNote,
    totalPrice,
    isAdded,
    handleAddCustomBouquet,
  } = useCustomBouquet(cart, updateCart);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Top Header & Progress Bar */}
        <div className="quiz-header" id="quiz-header">
          <div className="step-tracker">
            <span className="step-badge">
              Step <span id="current-step-num">{activeStep}</span> of 4
            </span>
            <span className="step-subtitle" id="step-title-tracker">
              {stepSubtitle}
            </span>
          </div>

          <h1 className="page-title">Craft Your Bespoke Arrangement</h1>
          <p className="page-desc">
            Allow our master florists to translate your sentiment into a living
            work of art, hand-tied with fresh seasonal stems.
          </p>

          <div className="progress-bar">
            <div
              className="progress-fill transition-all duration-300"
              id="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Custom Bouquet Builder Form */}
        <form
          className="quiz-container"
          id="quiz-container"
          onSubmit={handleAddCustomBouquet}
        >
          {/* STEP 1: Occasion & Mood */}
          <section
            className="quiz-step"
            data-step="1"
            onClick={() => setActiveStep((prev) => Math.max(prev, 1))}
          >
            <h2 className="step-heading">
              1. What is the occasion or mood for your bespoke bouquet?
            </h2>

            <div className="occasion-grid">
              {OCCASIONS.map((item) => (
                <label className="choice-card" key={item.value}>
                  <input
                    type="radio"
                    name="occasion"
                    value={item.value}
                    checked={occasion === item.value}
                    onChange={() => {
                      setOccasion(item.value);
                      setActiveStep((prev) => Math.max(prev, 2));
                    }}
                  />
                  <div className="card-inner">
                    <div className="card-img">
                      <img src={item.image} alt={item.value} />
                    </div>
                    <div className="card-text">
                      <h3>{item.value}</h3>
                      <p>{item.desc}</p>
                      <div className="card-bottom">
                        <span className="select-label">
                          {occasion === item.value ? "Selected" : "Select Mood"}
                        </span>
                        <span className="material-symbols-outlined check-icon">
                          check_circle
                        </span>
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* STEP 2: Favorite Flowers */}
          <section
            className="quiz-step"
            data-step="2"
            onClick={() => setActiveStep((prev) => Math.max(prev, 2))}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="step-heading !mb-0">
                2. Select your preferred hero floral varieties (Choose up to 3)
              </h2>
              <span className="text-xs font-semibold text-[#701240] bg-[#ffd9e3] px-3 py-1 rounded-full">
                {selectedFlowers.length} / 3 Selected
              </span>
            </div>

            {limitWarning && (
              <p className="text-sm font-medium text-[#701240] bg-[#ffd9e3]/60 border border-[#701240]/30 rounded-lg px-4 py-2 mb-4">
                You can choose up to 3 hero flowers. Unselect one first to swap
                varieties.
              </p>
            )}

            <div className="flower-grid">
              {FLOWERS.map((flower) => {
                const isChecked = selectedFlowers.includes(flower.value);
                return (
                  <label className="flower-card" key={flower.value}>
                    <input
                      type="checkbox"
                      name="flowers"
                      value={flower.value}
                      checked={isChecked}
                      onChange={() => {
                        toggleFlower(flower.value);
                        setActiveStep((prev) => Math.max(prev, 3));
                      }}
                    />
                    <div className="flower-inner">
                      <div className="flower-img">
                        <img src={flower.image} alt={flower.value} />
                        <span className="flower-check">
                          <span className="material-symbols-outlined">
                            check
                          </span>
                        </span>
                      </div>
                      <div className="flower-text">
                        <h3>{flower.value}</h3>
                        <p>{flower.subtitle}</p>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* STEP 3: Color Palette */}
          <section
            className="quiz-step"
            data-step="3"
            onClick={() => setActiveStep((prev) => Math.max(prev, 3))}
          >
            <h2 className="step-heading">
              3. Choose your harmonious color palette
            </h2>

            <div className="palette-grid">
              {PALETTES.map((item) => (
                <label className="palette-card" key={item.value}>
                  <input
                    type="radio"
                    name="palette"
                    value={item.value}
                    checked={palette === item.value}
                    onChange={() => {
                      setPalette(item.value);
                      setActiveStep(4);
                    }}
                  />
                  <div className="palette-inner">
                    <div className={`swatch ${item.swatchClass}`}>
                      <div className={`swatch-dot ${item.dotClass}`}></div>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* STEP 4: Finishing Touches / Vessel */}
          <section
            className="quiz-step"
            data-step="4"
            onClick={() => setActiveStep(4)}
          >
            <h2 className="step-heading">
              4. Select your finishing touches and vessel
            </h2>

            <div className="vessel-grid">
              {VESSELS.map((item) => (
                <label className="choice-card" key={item.value}>
                  <input
                    type="radio"
                    name="vessel"
                    value={item.value}
                    checked={vessel === item.value}
                    onChange={() => {
                      setVessel(item.value);
                      setActiveStep(4);
                    }}
                  />
                  <div className="card-inner">
                    <div className="card-img">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="card-text">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <div className="card-bottom">
                        <span className="select-label">
                          {vessel === item.value
                            ? "Selected"
                            : item.actionLabel}
                        </span>
                        <span className="material-symbols-outlined check-icon">
                          check_circle
                        </span>
                      </div>
                    </div>
                  </div>
                </label>
              ))}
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
                value={cardNote}
                onChange={(e) => {
                  setCardNote(e.target.value);
                  setActiveStep(4);
                }}
                placeholder="Write a sweet note to include with your bouquet..."
              />
              <p className="text-xs text-[#544247] mt-1">
                <strong>Your Blend:</strong> {occasion} •{" "}
                {selectedFlowers.join(", ")} • {palette} • {vessel}
              </p>
            </div>

            <div className="submit-area">
              <div className="estimated-price">
                <span>Estimated Total</span>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>

              <button type="submit" className="submit-btn">
                <span className="material-symbols-outlined">
                  {isAdded ? "check" : "shopping_bag"}
                </span>
                {isAdded ? "Added to Cart!" : "Add Custom Bouquet"}
              </button>

              {isAdded && onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("cart")}
                  className="text-sm font-semibold text-[#701240] underline hover:opacity-80 cursor-pointer"
                >
                  View Cart →
                </button>
              )}
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}