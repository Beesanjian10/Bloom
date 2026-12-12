import "../css/global.css";
import "../css/checkout.css";
import { useState } from "react";

export default function Checkout() {
  const [orderCompleted, setOrderCompleted] = useState(false);

  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    instructions: "",
  });

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  function handleDeliveryChange(e) {
    const { name, value } = e.target;

    setDeliveryInfo((prevInfo) => ({
      ...prevInfo,
      [name]: value,
    }));
  }
  function handleCompletePurchase(e) {
    e.preventDefault();

    // Check delivery information
    const isDeliveryInfoComplete =
      deliveryInfo.fullName.trim() !== "" &&
      deliveryInfo.phoneNumber.trim() !== "" &&
      deliveryInfo.address.trim() !== "" &&
      deliveryInfo.city.trim() !== "" &&
      deliveryInfo.state.trim() !== "" &&
      deliveryInfo.zipCode.trim() !== "";
    if (!isDeliveryInfoComplete) {
      alert("Please complete all delivery information.");
      return;
    }

    if (!deliveryDate || !deliveryTime) {
      alert("Please select a delivery date and time.");
      return;
    }

    // Complete the demo order
    setOrderCompleted(true);

    window.scrollTo(0, 0);
  }
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">


      {/* Main Page Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.25em] text-bloom-primary mb-3">
            Bloom Floral Atelier
          </p>

          <h1 className="font-serif text-4xl md:text-5xl text-bloom-heading">
            Checkout
          </h1>

          <p className="text-bloom-body mt-4 max-w-lg mx-auto leading-relaxed">
            You're one step away from making someone's day a little more
            beautiful.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Delivery Information */}
            <section className="bg-white rounded-2xl border border-bloom-border shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-12 h-12 rounded-full bg-bloom-secondary-soft flex items-center justify-center text-xl">
                  {" "}
                  📍{" "}
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-bloom-heading">
                    {" "}
                    Delivery Information
                  </h2>

                  <p className="text-sm text-bloom-body mt-1">
                    Where should we deliver your flowers?
                  </p>
                </div>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={deliveryInfo.fullName}
                    onChange={handleDeliveryChange}
                    id="fullName"
                    placeholder="Your Name"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phoneNumber"
                    value={deliveryInfo.phoneNumber}
                    onChange={handleDeliveryChange}
                    id="phoneNumber"
                    placeholder="(123) 456-7890"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Street Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    value={deliveryInfo.address}
                    onChange={handleDeliveryChange}
                    id="address"
                    placeholder="123 Bloom Street"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={deliveryInfo.city}
                    onChange={handleDeliveryChange}
                    id="city"
                    placeholder="Floral City"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="state"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    {" "}
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={deliveryInfo.state}
                    onChange={handleDeliveryChange}
                    id="state"
                    placeholder="FL"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="zipCode"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Zip Code
                  </label>

                  <input
                    type="text"
                    name="zipCode"
                    value={deliveryInfo.zipCode}
                    onChange={handleDeliveryChange}
                    id="zipCode"
                    placeholder="12345"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>
              </form>
            </section>

            {/* Delivery Date & Time */}
            <section className="bg-white rounded-2xl border border-bloom-border shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-12 h-12 rounded-full bg-bloom-secondary-soft flex items-center justify-center text-xl">
                  🗓️
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-bloom-heading">
                    Delivery Date & Time
                  </h2>

                  <p className="text-sm text-bloom-body mt-1">
                    Choose your preferred delivery schedule.
                  </p>
                </div>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="deliveryDate"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Preferred Delivery Date
                  </label>

                  <input
                    type="date"
                    name="deliveryDate"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    id="deliveryDate"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="deliveryTime"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Preferred Delivery Time
                  </label>

                  <input
                    type="time"
                    name="deliveryTime"
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    id="deliveryTime"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="instructions"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Special Instructions
                  </label>

                  <textarea
                    id="instructions"
                    name="instructions"
                    rows="3"
                    value={deliveryInfo.instructions}
                    onChange={handleDeliveryChange}
                    placeholder="Leave at the front door, etc."
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition resize-none"
                  ></textarea>
                </div>
              </form>
            </section>

            {/* Payment Information */}
            <section className="bg-white rounded-2xl border border-bloom-border shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-12 h-12 rounded-full bg-bloom-secondary-soft flex items-center justify-center text-xl">
                  💳
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-bloom-heading">
                    Payment Information
                  </h2>
                  <p className="text-sm text-bloom-body mt-1">
                    Enter your payment details.
                  </p>
                </div>
              </div>

              <form className="space-y-5" onSubmit={handleCompletePurchase}>
                <div>
                  <label
                    htmlFor="cardNumber"
                    className="block text-sm font-medium text-bloom-heading mb-2"
                  >
                    Card Number
                  </label>

                  <input
                    type="text"
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    required
                    className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="expiryDate"
                      className="block text-sm font-medium text-bloom-heading mb-2"
                    >
                      Expiry Date
                    </label>

                    <input
                      type="text"
                      id="expiryDate"
                      placeholder="MM/YY"
                      required
                      className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cvv"
                      className="block text-sm font-medium text-bloom-heading mb-2"
                    >
                      CVV
                    </label>

                    <input
                      type="password"
                      id="cvv"
                      placeholder="123"
                      required
                      className="w-full rounded-lg border border-bloom-border bg-bloom-cream/30 px-4 py-3 text-sm focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                    />
                  </div>
                </div>

                <p className="text-xs text-bloom-body">
                  🔒 This is a demo checkout. Do not enter real payment
                  information.
                </p>

                <button
                  type="submit"
                  className="w-full bg-bloom-secondary text-bloom-heading font-medium py-3 rounded-lg hover:bg-bloom-primary hover:text-white transition duration-300"
                >
                  Complete Purchase
                </button>
              </form>
            </section>

            {/* Order Review */}

            <section className="bg-white rounded-2xl border border-bloom-border shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-bloom-secondary-soft flex items-center justify-center text-xl">
                  🧾
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-bloom-heading">
                    Order Review
                  </h2>

                  <p className="text-sm text-bloom-body mt-1">
                    Take a final look at your order.
                  </p>
                </div>
              </div>

              <div className="bg-bloom-cream/50 rounded-xl p-5">
                <ul className="space-y-3 text-sm text-bloom-body">
                  <li className="flex justify-between">
                    <span>Item</span>
                    <span className="font-medium text-bloom-heading">
                      Bloom Bouquet
                    </span>
                  </li>

                  <li className="flex justify-between">
                    <span>Quantity</span>
                    <span className="font-medium text-bloom-heading">1</span>
                  </li>

                  <li className="flex justify-between">
                    <span>Total</span>
                    <span className="font-medium text-bloom-heading">
                      $58.49
                    </span>
                  </li>

                  <li className="flex justify-between">
                    <span>Delivery Date</span>
                    <span className="font-medium text-bloom-heading">
                      {deliveryDate || "Not selected"}
                    </span>
                  </li>

                  <li className="flex justify-between">
                    <span>Delivery Time</span>
                    <span className="font-medium text-bloom-heading">
                      {deliveryTime || "Not selected"}
                    </span>
                  </li>
                </ul>
              </div>

            </section>

          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:sticky lg:top-8 space-y-6">
            {/* Summary Card */}
            <div className="bg-white rounded-2xl border border-bloom-border shadow-sm p-6 md:p-8">
              <h2 className="font-serif text-2xl text-bloom-heading mb-6">
                Your Order
              </h2>

              {/* Product */}
              <div className="flex items-center gap-4 pb-6 border-b border-bloom-border">
                <div className="w-20 h-20 rounded-xl bg-bloom-secondary-soft flex items-center justify-center text-3xl">
                  💐
                </div>

                <div className="flex-1">
                  <h3 className="font-medium text-bloom-heading">
                    Bloom Bouquet
                  </h3>

                  <p className="text-sm text-bloom-body mt-1">Quantity: 1</p>
                </div>

                <span className="font-medium text-bloom-heading">$49.99</span>
              </div>

              {/* Price Details */}
              <div className="space-y-4 py-6 border-b border-bloom-border">
                <div className="flex justify-between text-sm text-bloom-body">
                  <span>Subtotal</span>
                  <span>$49.99</span>
                </div>

                <div className="flex justify-between text-sm text-bloom-body">
                  <span>Shipping</span>
                  <span>$5.00</span>
                </div>

                <div className="flex justify-between text-sm text-bloom-body">
                  <span>Tax</span>
                  <span>$3.50</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center pt-5">
                <span className="font-semibold text-bloom-heading">Total</span>

                <span className="font-serif text-2xl font-semibold text-bloom-primary">
                  $58.49
                </span>
              </div>

              <div className="mt-6 bg-bloom-cream/70 rounded-xl p-4 text-center">
                <p className="text-sm text-bloom-heading font-medium">
                  A little happiness, beautifully delivered.
                </p>

                <p className="text-xs text-bloom-body mt-2">
                  Thank you for choosing Bloom 🌸
                </p>
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-bloom-secondary-soft/50 rounded-2xl p-6 text-center">
              <h3 className="font-serif text-xl text-bloom-heading">
                Need a little help?
              </h3>

              <p className="text-sm text-bloom-body mt-2">
                We're here to help make your experience special.
              </p>

              <a
                href="contact.html"
                className="inline-block mt-4 text-sm font-medium text-bloom-primary underline underline-offset-4 hover:text-bloom-primary-dark"
              >
                Contact Us
              </a>
            </div>
          </aside>
        </div>

        {/* Order Confirmation */}
        {orderCompleted && (
          <section className="mt-12 bg-white rounded-2xl border border-bloom-border shadow-sm p-8 md:p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-bloom-secondary-soft flex items-center justify-center text-3xl mb-5">
              🌸
            </div>

            <h2 className="font-serif text-3xl text-bloom-heading">
              Thank You for Your Order!
            </h2>

            <p className="max-w-xl mx-auto mt-4 text-bloom-body leading-relaxed">
              A confirmation email will be sent to you shortly with the details of
              your purchase and delivery information.
            </p>

            <div className="mt-7 space-y-3 text-sm text-bloom-body">
              <p>
                Email:{" "}
                <a
                  href="mailto:support@bloom.com"
                  className="text-bloom-primary hover:underline"
                >
                  support@bloom.com
                </a>
              </p>

              <p>
                Phone:{" "}
                <a
                  href="tel:+1234567890"
                  className="text-bloom-primary hover:underline"
                >
                  +1 (234) 567-890
                </a>
              </p>

              <p>Estimated Delivery Time: 2–3 business days</p>
            </div>

            <a
              href="../index.html"
              className="inline-block mt-8 bg-bloom-primary text-white px-8 py-3 rounded-lg hover:bg-bloom-primary-dark transition duration-300"
            >
              Back to Home
            </a>
          </section>
        )}
      </main>


    </div>
  );
}