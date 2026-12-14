import "../css/home.css";

export default function Home({ onNavigate }) {
  const handleAdd = (e, name) => {
    e.stopPropagation();
    alert(`${name} added to your Bloom bag!`);
  };

  return (
    <div className="bg-background font-body-md text-body-md text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      <main className="w-full bg-background min-h-screen">
        <div className="flex flex-col w-full">
          {/* 1. Full-width Hero Section */}
          <section className="relative w-full overflow-hidden bg-surface pb-space-xl">
            <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin pt-space-lg">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_12px_32px_-6px_rgba(142,44,87,0.08)] bg-surface-container-low min-h-[580px] lg:min-h-[640px] flex items-center">
            
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: "url('/images/flowers.avif')" }}
                ></div>

                {/* Subtle Editorial Scrim / Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/75 to-transparent backdrop-blur-[2px] max-w-2xl lg:max-w-3xl"></div>

                {/* Hero Content Block */}
                <div className="relative z-10 p-space-lg md:p-space-xl max-w-xl lg:max-w-2xl flex flex-col items-start gap-space-md">
                  {/* Delivery Feature Badges */}
                  <div className="flex flex-wrap items-center gap-space-xs">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-secondary-container/80 text-on-secondary-container font-label-sm text-label-sm tracking-wide">
                      <span className="material-symbols-outlined text-[16px] text-secondary">
                        local_shipping
                      </span>
                      Same-Day Hand Delivery
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-tertiary-fixed/70 text-on-tertiary-fixed-variant font-label-sm text-label-sm tracking-wide">
                      <span className="material-symbols-outlined text-[16px] text-tertiary">
                        eco
                      </span>
                      Eco-Friendly Wraps
                    </span>
                  </div>

                  {/* Main Hero Headline */}
                  <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface leading-tight font-serif">
                    Fresh flowers, <br />
                    <span className="italic text-primary font-normal">
                      beautifully simple
                    </span>
                  </h1>

                  {/* Subtitle */}
                  <p className="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
                    Hand-arranged artisanal stems, locally and sustainably
                    gathered, brought straight from garden to vase.
                  </p>

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate("shop")}
                      className="inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-primary text-on-primary font-label-lg text-label-lg shadow-[0_6px_16px_rgba(142,44,87,0.25)] hover:bg-primary-container transition-all cursor-pointer"
                    >
                      Shop Now
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate("shop")}
                      className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-surface/80 text-primary font-label-lg text-label-lg hover:bg-surface-container transition-all shadow-sm cursor-pointer"
                    >
                      Explore Seasonal Stems
                      <span className="material-symbols-outlined text-[18px] ml-1.5">
                        arrow_forward
                      </span>
                    </button>
                  </div>

                  {/* Micro Botanical Note */}
                  <div className="flex items-center gap-3 pt-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <div className="flex -space-x-1.5">
                      <div className="w-6 h-6 rounded-full bg-secondary-fixed flex items-center justify-center text-[10px] text-on-secondary-fixed">
                        🌸
                      </div>
                      <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center text-[10px] text-on-primary-fixed">
                        🌿
                      </div>
                      <div className="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center text-[10px] text-on-tertiary-fixed">
                        ✨
                      </div>
                    </div>
                    <span>
                      Over 14,000 seasonal arrangements delivered fresh this
                      month
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Three Category Cards */}
          <section className="w-full bg-surface-bright py-space-xl">
            <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
                <div>
                  <span className="font-label-md text-label-md text-primary uppercase tracking-widest font-semibold">
                    Curation
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-serif mt-1">
                    Explore By Botanical Type
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {/* Card 1: Fresh Cut Flowers */}
                <div
                  onClick={() => onNavigate("shop")}
                  className="group relative flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.12)] transition-all duration-300 cursor-pointer"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container">
                    {/* PHOTO 3: Fresh Cut Flowers category image */}
                    <img
                      src="/images/fresh-flower.jpeg"
                      alt="Fresh Cut Flowers"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm shadow-sm">
                        Daily Harvest
                      </span>
                    </div>
                  </div>
                  <div className="p-space-lg flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif group-hover:text-primary transition-colors">
                        Fresh Cut Flowers
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                        Morning harvests arranged for effortless living,
                        harvested in small-batch estates.
                      </p>
                    </div>
                    <div className="pt-space-md flex items-center font-label-lg text-label-lg text-primary font-semibold group-hover:translate-x-1 transition-transform">
                      <span>Explore Stems</span>
                      <span className="material-symbols-outlined text-[18px] ml-1">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 2: Potted Plants */}
                <div
                  onClick={() => onNavigate("shop")}
                  className="group relative flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.12)] transition-all duration-300 cursor-pointer"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container">
                    {/* PHOTO 4: Potted Plants category image */}
                    <img
                      src="/images/potted-flowers.jpg"
                      alt="Potted Plants"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm shadow-sm">
                        Living Sanctuary
                      </span>
                    </div>
                  </div>
                  <div className="p-space-lg flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif group-hover:text-primary transition-colors">
                        Potted Plants
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                        Long-lasting greenery to enrich your sanctuary with
                        organic calm and vitality.
                      </p>
                    </div>
                    <div className="pt-space-md flex items-center font-label-lg text-label-lg text-primary font-semibold group-hover:translate-x-1 transition-transform">
                      <span>Shop Potted</span>
                      <span className="material-symbols-outlined text-[18px] ml-1">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 3: Hand-made Bouquets */}
                <div
                  onClick={() => onNavigate("custom-bouquet")}
                  className="group relative flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.12)] transition-all duration-300 cursor-pointer"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container">
                    {/* PHOTO 5: Hand-made Bouquets category image */}
                    <img
                      src="/images/bouquet.avif"
                      alt="Hand-made Bouquets"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm shadow-sm">
                        Bespoke Design
                      </span>
                    </div>
                  </div>
                  <div className="p-space-lg flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif group-hover:text-primary transition-colors">
                        Hand-made Bouquets
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                        Signature bespoke floristry tied with care by our
                        resident floral artisans.
                      </p>
                    </div>
                    <div className="pt-space-md flex items-center font-label-lg text-label-lg text-primary font-semibold group-hover:translate-x-1 transition-transform">
                      <span>View Bouquets</span>
                      <span className="material-symbols-outlined text-[18px] ml-1">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Best Sellers Row */}
          <section className="w-full bg-surface-container-low/60 py-space-xl">
            <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
              {/* Section Header */}
              <div className="flex items-end justify-between mb-space-lg">
                <div>
                  <span className="font-label-md text-label-md text-primary uppercase tracking-widest font-semibold">
                    Atelier Favorites
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-serif mt-1">
                    Best Selling Bouquets
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("shop")}
                  className="group flex items-center gap-1 text-primary font-label-lg text-label-lg hover:text-tertiary transition-colors pb-1 cursor-pointer"
                >
                  <span>View All Bouquets</span>
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
                    arrow_right_alt
                  </span>
                </button>
              </div>

              {/* 4-Item Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {/* Product Card 1 */}
                <div
                  onClick={() => onNavigate("product-details")}
                  className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.1)] transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                    
                    <img
                      src="/images/bouquet-02-pink-romantic-medium.jpg"
                      alt="The Blush Reverie"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Bestseller
                      </span>
                    </div>
                    <button
                      aria-label="Add to Wishlist"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <div className="flex items-center gap-1 text-primary">
                        <span className="material-symbols-outlined text-[16px] star-filled">
                          star
                        </span>
                        <span className="font-label-sm text-label-sm font-semibold text-on-surface">
                          5.0
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                          (184)
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif mt-1">
                        The Blush Reverie
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Blush Peonies, Spray Roses &amp; Silver Dollar
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          From
                        </span>
                        <p className="font-headline-sm text-headline-sm text-primary font-semibold">
                          $78
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleAdd(e, "The Blush Reverie")}
                        className="px-4 py-2.5 rounded-2xl bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1.5 hover:bg-primary-container transition-all shadow-[0_4px_12px_rgba(142,44,87,0.2)] cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          shopping_bag
                        </span>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Card 2 */}
                <div
                  onClick={() => onNavigate("product-details")}
                  className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.1)] transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                    
                    <img
                      src="/images/bouquet-14-coral-romantic-large.jpg"
                      alt="Dawn Ranunculus"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                        Holland Harvest
                      </span>
                    </div>
                    <button
                      aria-label="Add to Wishlist"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <div className="flex items-center gap-1 text-primary">
                        <span className="material-symbols-outlined text-[16px] star-filled">
                          star
                        </span>
                        <span className="font-label-sm text-label-sm font-semibold text-on-surface">
                          5.0
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                          (92)
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif mt-1">
                        Dawn Ranunculus
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Peach Ranunculus, Astilbe &amp; Sweet Mint
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          From
                        </span>
                        <p className="font-headline-sm text-headline-sm text-primary font-semibold">
                          $68
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleAdd(e, "Dawn Ranunculus")}
                        className="px-4 py-2.5 rounded-2xl bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1.5 hover:bg-primary-container transition-all shadow-[0_4px_12px_rgba(142,44,87,0.2)] cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          shopping_bag
                        </span>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Card 3 */}
                <div
                  onClick={() => onNavigate("product-details")}
                  className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.1)] transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                    
                    <img
                      src="/images/bouquet-03-burgundy-moody-large.jpg"
                      alt="Midnight Peony"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">
                        Limited Edition
                      </span>
                    </div>
                    <button
                      aria-label="Add to Wishlist"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <div className="flex items-center gap-1 text-primary">
                        <span className="material-symbols-outlined text-[16px] star-filled">
                          star
                        </span>
                        <span className="font-label-sm text-label-sm font-semibold text-on-surface">
                          5.0
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                          (147)
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif mt-1">
                        Midnight Peony
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Burgundy Peony, Dark Scabiosa &amp; Waxflower
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          From
                        </span>
                        <p className="font-headline-sm text-headline-sm text-primary font-semibold">
                          $95
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleAdd(e, "Midnight Peony")}
                        className="px-4 py-2.5 rounded-2xl bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1.5 hover:bg-primary-container transition-all shadow-[0_4px_12px_rgba(142,44,87,0.2)] cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          shopping_bag
                        </span>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Card 4 */}
                <div
                  onClick={() => onNavigate("product-details")}
                  className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(142,44,87,0.1)] transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                    
                    <img
                      src="/images/bouquet-29-fuchsia-playful-large.jpg"
                      alt="Classic Crimson Roses"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                        Local Bloom
                      </span>
                    </div>
                    <button
                      aria-label="Add to Wishlist"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <div className="flex items-center gap-1 text-primary">
                        <span className="material-symbols-outlined text-[16px] star-filled">
                          star
                        </span>
                        <span className="font-label-sm text-label-sm font-semibold text-on-surface">
                          5.0
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                          (210)
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-serif mt-1">
                        Garden Rose Symphony
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Apricot Roses, Jasmine Foliage &amp; White Veronicas
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          From
                        </span>
                        <p className="font-headline-sm text-headline-sm text-primary font-semibold">
                          $84
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleAdd(e, "Garden Rose Symphony")}
                        className="px-4 py-2.5 rounded-2xl bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1.5 hover:bg-primary-container transition-all shadow-[0_4px_12px_rgba(142,44,87,0.2)] cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          shopping_bag
                        </span>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Interactive Quiz Banner */}
          <section className="w-full bg-surface py-space-xl">
            <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
              <div className="relative w-full rounded-2xl bg-primary-fixed/40 overflow-hidden shadow-[0_8px_24px_-4px_rgba(142,44,87,0.06)] p-space-lg md:p-space-xl lg:p-12">
                {/* Subtle botanical decorative background circle */}
                <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary-fixed/30 pointer-events-none blur-3xl"></div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-space-xl items-center">
                  <div className="lg:col-span-7 flex flex-col items-start gap-space-md">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-primary font-label-sm text-label-sm font-semibold shadow-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        psychology_alt
                      </span>
                      Floral Stylist Assistant
                    </span>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-serif">
                      Find Your Perfect Bouquet
                    </h2>
                    <p className="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-xl">
                      Take our 1-minute quiz and let our master florists match
                      your space, mood, or occasion with the ideal floral
                      pairing.
                    </p>

                    {/* Quiz Steps preview pill tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-3 py-1.5 rounded-full bg-surface text-on-surface font-label-sm text-label-sm shadow-xs flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>{" "}
                        1. Select Occasion
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-surface text-on-surface font-label-sm text-label-sm shadow-xs flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-primary-fixed-dim"></span>{" "}
                        2. Fragrance Preference
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-surface text-on-surface font-label-sm text-label-sm shadow-xs flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-secondary-fixed"></span>{" "}
                        3. Vase Compatibility
                      </span>
                    </div>

                    <div className="pt-space-xs">
                      <button
                        type="button"
                        onClick={() => onNavigate("custom-bouquet")}
                        className="px-8 py-3.5 rounded-2xl bg-primary text-on-primary font-label-lg text-label-lg shadow-[0_6px_16px_rgba(142,44,87,0.25)] hover:bg-primary-container transition-all cursor-pointer"
                      >
                        Start the Quiz
                      </button>
                    </div>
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