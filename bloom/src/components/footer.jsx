import React, { useState } from "react";

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState(null); // { type: "success" | "error", text: string }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes("@")) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setStatusMessage({
      type: "success",
      text: `Thank you for subscribing! Botanical notes will be sent to ${email.trim()}.`,
    });
    setEmail("");

    setTimeout(() => {
      setStatusMessage(null);
    }, 5000);
  };

  const navigateTo = (e, pageName) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(pageName);
    }
  };

  return (
    <footer className="w-full bg-surface-container-low text-on-surface shadow-[0_-4px_24px_-6px_rgba(142,44,87,0.03)]">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin pt-space-xl pb-space-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter lg:gap-space-xl pb-space-xl">
          {/* Brand & Studio Info */}
          <div className="lg:col-span-4 space-y-space-md">
            <button
              type="button"
              onClick={(e) => navigateTo(e, "home")}
              className="flex items-center gap-3 cursor-pointer text-left"
            >
              <span className="w-7 h-7 flex items-center justify-center">
                <svg
                  viewBox="0 0 160 160"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g transform="translate(80,80)">
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <path
                        key={deg}
                        d="M 0,-68 C 18,-52 24,-28 0,-8 C -24,-28 -18,-52 0,-68 Z"
                        transform={`rotate(${deg})`}
                        fill="#8E2C57"
                      />
                    ))}
                    <circle cx="0" cy="0" r="9" fill="#E8799A" />
                    <circle cx="0" cy="0" r="4" fill="#FFF9F5" />
                  </g>
                </svg>
              </span>
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-serif">
                Bloom Floral
              </span>
            </button>

            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Curated botanical arrangements and bespoke seasonal florals crafted
              with artistic grace, celebrating nature&apos;s most exquisite
              fleeting blooms.
            </p>
            <div className="pt-space-xs">
              <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">
                Studio &amp; Flagship
              </p>
              <p className="font-body-sm text-body-sm text-on-surface">
                418 Blossom Lane, Garden District
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                concierge@bloomfloral.com
              </p>
            </div>
          </div>

          {/* Collection Links */}
          <div className="lg:col-span-2 space-y-space-sm">
            <h3 className="font-label-lg text-label-lg text-primary tracking-wider uppercase">
              Collection
            </h3>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#shop"
                  onClick={(e) => navigateTo(e, "shop")}
                >
                  Shop All
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#shop"
                  onClick={(e) => navigateTo(e, "shop")}
                >
                  Seasonal Stems
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#shop"
                  onClick={(e) => navigateTo(e, "shop")}
                >
                  Subscriptions
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#shop"
                  onClick={(e) => navigateTo(e, "shop")}
                >
                  Vases &amp; Vessels
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 space-y-space-sm">
            <h3 className="font-label-lg text-label-lg text-primary tracking-wider uppercase">
              Studio
            </h3>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#custom-bouquet"
                  onClick={(e) => navigateTo(e, "custom-bouquet")}
                >
                  Custom Bouquet
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#care-guide"
                  onClick={(e) => navigateTo(e, "care-guide")}
                >
                  Care Guides
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#about"
                  onClick={(e) => navigateTo(e, "about")}
                >
                  About Bloom
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors cursor-pointer"
                  href="#contact"
                  onClick={(e) => navigateTo(e, "contact")}
                >
                  Contact Concierge
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter & Socials */}
          <div className="lg:col-span-4 space-y-space-md">
            <div className="bg-surface rounded-xl p-space-lg shadow-[0_4px_20px_-4px_rgba(142,44,87,0.05)]">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                The Bloom Subscription
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 mb-space-md">
                Receive botanical musings, invitations to seasonal releases, and
                floral styling notes.
              </p>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex items-center gap-space-xs"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (statusMessage) setStatusMessage(null);
                  }}
                  placeholder="Your email address"
                  className="flex-1 bg-surface-container-lowest font-body-sm text-body-sm text-on-surface placeholder:text-outline px-4 py-3 rounded-full outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-all shadow-[0_4px_12px_rgba(142,44,87,0.2)] shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </form>

              {statusMessage && (
                <div
                  className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                    statusMessage.type === "success"
                      ? "bg-[#d2e9c8]/70 text-[#2f4729]"
                      : "bg-[#ffdad6] text-[#93000a]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {statusMessage.type === "success" ? "check_circle" : "error"}
                  </span>
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-space-sm pt-space-xs">
              <a
                aria-label="Floral inspirations gallery"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed transition-colors"
                href="#shop"
                onClick={(e) => navigateTo(e, "shop")}
              >
                <span className="material-symbols-outlined text-[18px]">
                  filter_vintage
                </span>
              </a>
              <a
                aria-label="Studio updates"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed transition-colors"
                href="#care-guide"
                onClick={(e) => navigateTo(e, "care-guide")}
              >
                <span className="material-symbols-outlined text-[18px]">
                  spa
                </span>
              </a>
              <a
                aria-label="Customer support inquiries"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed transition-colors"
                href="#contact"
                onClick={(e) => navigateTo(e, "contact")}
              >
                <span className="material-symbols-outlined text-[18px]">
                  local_florist
                </span>
              </a>
              <a
                aria-label="Studio location pin"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-secondary-fixed transition-colors"
                href="#about"
                onClick={(e) => navigateTo(e, "about")}
              >
                <span className="material-symbols-outlined text-[18px]">
                  location_on
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-space-md flex flex-col md:flex-row items-center justify-between gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
          <p>© 2026 Bloom Floral. Crafted with quiet elegance.</p>
          <div className="flex items-center gap-space-lg">
            <a
              className="hover:text-primary transition-colors cursor-pointer"
              href="#about"
              onClick={(e) => navigateTo(e, "about")}
            >
              Privacy Policy
            </a>
            <a
              className="hover:text-primary transition-colors cursor-pointer"
              href="#contact"
              onClick={(e) => navigateTo(e, "contact")}
            >
              Delivery Terms
            </a>
            <a
              className="hover:text-primary transition-colors cursor-pointer"
              href="#about"
              onClick={(e) => navigateTo(e, "about")}
            >
              Sustainability Pledge
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}