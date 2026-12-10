import "../css/global.css";
import "../css/about.css";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      

      {/* Main Page Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* About hero */}
        <section className="about_hero text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            Established 2018
          </span>

          <h1 className="font-serif text-4xl md:text-6xl text-bloom-heading mt-5 mb-4">
            Our Botanical Story
          </h1>

          <p className="text-lg max-w-2xl mx-auto leading-relaxed">
            Quiet luxury and artisan floristry, celebrating nature's most
            exquisite fleeting moments through thoughtful, sustainable design.
          </p>
        </section>

        {/* Our philosophy */}
        <section className="philosophy grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 ">
          <div>
            <span className="philosophy_labe">The Philosophy</span>
            <h2 className="font-serif text-3xl mt-4 mb-6">
              Rooted in Grace, Cultivated with Intent
            </h2>
            <p className="leading-relaxed mb-4">
              Founded in the heart of the Garden District, Bloom Atelier began
              as a quiet rebellion against mass-produced commercial
              arrangements.
            </p>
            <p className="leading-relaxed">
              Every stem we source is hand-selected from local growers who honor
              the earth's natural rhythms.
            </p>
          </div>
          <div className="philosophy_image">
            {/* image for philosophy_image */}
          </div>
        </section>

        {/* Our values section */}
        <section className="our_values text-center mb-16">
          <h2 className="font-serif text-3xl mb-8">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3  gap-6">
            <div className="value_card p-6 rounded-xl">
              <h3 className="text-xl mb-3">Sustainability</h3>
              <p>We respect nature and choose sustainable materials.</p>
            </div>

            <div className="value_card p-6 rounded-xl">
              <h3 className="text-xl mb-3">Artistry</h3>
              <p>Every bouquet is designed with creativity and care.</p>
            </div>

            <div className="value_card p-6 rounded-xl">
              <h3 className="text-xl mb-3">Quality</h3>
              <p>We select fresh flowers to ensure lasting beauty.</p>
            </div>
          </div>
        </section>

        {/* Our team section */}
        <section className="our_team text-center text-3xl mb-8">
          <h2 className="font-serif text-3xl mb-8">Meet Our Master Florists</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="team_member p-6">
              <h3 className="font-serif text-xl mb-2">Beesan</h3>
              <p>Creative Director</p>
            </div>

            <div className="team_member p-6">
              <h3 className="font-serif text-xl mb-2">Bylasan</h3>
              <p>Floral Designer</p>
            </div>

            <div className="team_member p-6">
              <h3 className="font-serif text-xl mb-2">Jana</h3>
              <p>Customer Experience</p>
            </div>
          </div>
        </section>

        {/* Customer reviews section */}
        <section className="customer_reviews text-center mb-16">
          <h2 className="font-serif text-3xl mb-8">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="review_card p-6 rounded-xl">
              <span className="stars">★★★★★</span>
              <p className="my_4">
                Beautiful flowers and amazing service. I loved every detail of
                my bouquet!
              </p>
              <h3 className="font-semibold">Sarah</h3>
            </div>

            <div className="review_card p-6 rounded-xl">
              <span className="stars">★★★★★</span>
              <p className="my_4">
                Beautiful flowers and amazing service. I loved every detail of
                my bouquet!
              </p>
              <h3 className="font-semibold">Emma</h3>
            </div>
          </div>
        </section>

        {/* Shop section */}
        <section className="shop_section text-center p-10 rounded-xl">
          <h2 className="font-serif text-3xl mb-4">Find Your Perfect Bloom</h2>
          <p className="mb-6">
            Discover our collection of fresh flowers and handcrafted bouquets.
          </p>
          <a
            href="shop.html"
            className="shop_button inline-block px-8 py-3 rounded-full"
          >
            Explore Our Shop
          </a>
        </section>
      </main>

      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        <h1 className="font-serif text-3xl text-bloom-heading">Page Title</h1>
      </main>

      {/* Shared Footer (Injected by main.js) */}
      <div id="footer"></div>
    </div>
  );
}