import { useState } from "react";
import "../css/care-guide.css";

export default function CareGuide() {
  const [search, setSearch] = useState("");
  function matchesSearch(text) {
    return text.toLowerCase().includes(search.toLowerCase());
  }
  return (
    <div className="bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">
      {/* Main Page Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Hero section */}
        <section className="care_hero text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-bloom-heading mb-4">
            The Bloom Care Guide
          </h1>
          <p className="max-w-2xl mx-auto leading-relaxed">
            Learn how to keep your flowers fresh and your plants healthy with
            our simple care tips.
          </p>
        </section>

        <div className="text-center mb-12">
          <input
            type="text"
            placeholder="Search care tip..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search_input w-full max-w-md px-5 py-3 rounded-full bg-white border border-bloom-border-medium text-bloom-heading placeholder:text-bloom-muted shadow-bloom-subtle focus:outline-none focus:border-bloom-primary"
          />
        </div>

        {/* Cut flower care */}
        <section className="cut_flowers mb-16">
          <h2 className="font-serif text-3xl text-bloom-heading text-center mb-8">
            Cut Flowers Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {matchesSearch(
              "Fresh Water Change the water every two days to keep your flowers fresh."
            ) && (
              <div className="care_card bg-white border border-bloom-border shadow-bloom-subtle p-6 rounded-xl">
                <h3 className="font-serif text-xl text-bloom-heading mb-3">
                  Fresh Water
                </h3>
                <p>
                  Change the water every two days to keep your flowers fresh.
                </p>
              </div>
            )}

            {matchesSearch(
              "Trim the Stems Cut the stems at a 45-degree angle to improve water absorption."
            ) && (
              <div className="care_card bg-white border border-bloom-border shadow-bloom-subtle p-6 rounded-xl">
                <h3 className="font-serif text-xl text-bloom-heading mb-3">
                  Trim the Stems
                </h3>
                <p>
                  Cut the stems at a 45-degree angle to improve water absorption.
                </p>
              </div>
            )}

            {matchesSearch(
              "Proper Lighting Keep your flowers away from direct sunlight and heat sources."
            ) && (
              <div className="care_card bg-white border border-bloom-border shadow-bloom-subtle p-6 rounded-xl">
                <h3 className="font-serif text-xl text-bloom-heading mb-3">
                  Proper Lighting
                </h3>
                <p>
                  Keep your flowers away from direct sunlight and heat sources.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Potted plants care section */}
        <section className="potted_plants mb-16">
          <h2 className="font-serif text-3xl text-bloom-heading text-center mb-8">
            Potted Plants Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {matchesSearch(
              "Watering Check the soil before watering and avoid overwatering your plants."
            ) && (
              <div className="care_card bg-white border border-bloom-border shadow-bloom-subtle p-6 rounded-xl">
                <h3 className="font-serif text-xl text-bloom-heading mb-3">
                  Watering
                </h3>
                <p>
                  Check the soil before watering and avoid overwatering your
                  plants.
                </p>
              </div>
            )}

            {matchesSearch(
              "Sunlight Place your plants where they receive suitable light for their species."
            ) && (
              <div className="care_card bg-white border border-bloom-border shadow-bloom-subtle p-6 rounded-xl">
                <h3 className="font-serif text-xl text-bloom-heading mb-3">
                  Sunlight
                </h3>
                <p>
                  Place your plants where they receive suitable light for their
                  species.
                </p>
              </div>
            )}

            {matchesSearch(
              "Soil and Drainage Use suitable potting soil and pots with drainage holes."
            ) && (
              <div className="care_card bg-white border border-bloom-border shadow-bloom-subtle p-6 rounded-xl">
                <h3 className="font-serif text-xl text-bloom-heading mb-3">
                  Soil and Drainage
                </h3>
                <p>
                  Use suitable potting soil and pots with drainage holes.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}