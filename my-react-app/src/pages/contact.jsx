import "../css/global.css";
import "../css/contact.css";
import { useState } from "react";


export default function Contact() {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const userMessage = formData.get("message");

    console.log({
      name,
      email,
      subject,
      message: userMessage,
    });

    setMessage("Thank you! Your message has been received.");

    e.target.reset();
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bloom-cream text-bloom-body font-sans antialiased selection:bg-bloom-secondary-soft selection:text-bloom-primary">


      {/* Main Page Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
        <h1 className="font-serif text-3xl text-bloom-heading">Contact Us</h1>
        <p className="mt-4 text-lg text-bloom-body font-serif">
          Have questions or feedback? We'd love to hear from you!
        </p>
        <div className="mt-8 flex flex-col gap-8 md:flex-row">
          {/* Contact Form Section */}
          <section className="flex-1 bg-white p-8 rounded-2xl shadow-sm border border-bloom-border">
            <span className="text-sm tracking-widest uppercase text-bloom-primary">
              Contact Us
            </span>

            <h2 className="font-serif text-3xl text-bloom-heading mt-2">
              Send Us a Message
            </h2>

            <p className="text-bloom-body mt-3 leading-relaxed">
              We'd love to hear from you! Fill out the form below and we'll get
              back to you soon.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit} >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-bloom-heading mb-2"
                >
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-bloom-border rounded-lg px-4 py-3 bg-bloom-cream/30 focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-bloom-heading mb-2"
                >
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                  required
                  className="w-full border border-bloom-border rounded-lg px-4 py-3 bg-bloom-cream/30 focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-bloom-heading mb-2"
                >
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  id="subject"
                  placeholder="What is this about?"
                  required
                  className="w-full border border-bloom-border rounded-lg px-4 py-3 bg-bloom-cream/30 focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-bloom-heading mb-2"
                >
                  Your Message
                </label>

                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full border border-bloom-border rounded-lg px-4 py-3 bg-bloom-cream/30 focus:outline-none focus:border-bloom-primary focus:ring-1 focus:ring-bloom-primary transition resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-bloom-primary text-white font-medium py-3 rounded-lg hover:bg-bloom-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-bloom-primary-dark focus:ring-offset-2"
              >
                Send Message →
              </button>
              {message && (
                <p className="text-center text-sm text-green-700">
                  {message}
                </p>
              )}
            </form>
          </section>

          {/* Delivery FAQ Section */}
          <section className="flex-1 bg-white p-8 rounded-2xl shadow-sm border border-bloom-border">
            <span className="text-sm tracking-widest uppercase text-bloom-primary">
              Need Help?
            </span>

            <h2 className="font-serif text-3xl text-bloom-heading mt-2">
              Delivery Questions
            </h2>

            <p className="text-bloom-body mt-3 leading-relaxed">
              Everything you need to know about our flower delivery service.
            </p>

            <div className="mt-8 space-y-4">
              {/* FAQ 1 */}
              <details className="group border border-bloom-border rounded-xl p-5 hover:border-bloom-primary transition-colors">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-bloom-heading">
                  Do you offer same-day delivery?
                  <span className="text-bloom-primary text-xl transition-transform group-open:rotate-180">
                    +
                  </span>
                </summary>

                <p className="mt-4 pt-3 border-t border-bloom-border text-bloom-body leading-relaxed">
                  Yes! We offer same-day delivery for orders placed before 12:00
                  PM.
                </p>
              </details>

              {/* FAQ 2 */}
              <details className="group border border-bloom-border rounded-xl p-5 hover:border-bloom-primary transition-colors">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-bloom-heading">
                  Do you deliver outside the city limits?
                  <span className="text-bloom-primary text-xl transition-transform group-open:rotate-180">
                    +
                  </span>
                </summary>

                <p className="mt-4 pt-3 border-t border-bloom-border text-bloom-body leading-relaxed">
                  We currently deliver to all areas within the city limits.
                </p>
              </details>

              {/* FAQ 3 */}
              <details className="group border border-bloom-border rounded-xl p-5 hover:border-bloom-primary transition-colors">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-bloom-heading">
                  What are the delivery charges?
                  <span className="text-bloom-primary text-xl transition-transform group-open:rotate-180">
                    +
                  </span>
                </summary>

                <p className="mt-4 pt-3 border-t border-bloom-border text-bloom-body leading-relaxed">
                  Delivery charges vary based on your location and the size of
                  your order. Please contact us for a custom quote.
                </p>
              </details>
            </div>

            {/* Help Message */}
            <div className="mt-8 bg-bloom-secondary-soft/40 rounded-xl p-5">
              <h3 className="font-serif text-xl text-bloom-heading">
                Still have questions?
              </h3>

              <p className="text-bloom-body mt-2">
                We're always happy to help you!
              </p>

              <a
                href="mailto:info@bloomfloral.com"
                className="inline-block mt-3 text-bloom-primary font-medium hover:underline"
              >
                Contact Our Team →
              </a>
            </div>
          </section>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Contact Information */}
          <section className="bg-white rounded-2xl shadow-sm border border-bloom-border p-8">
            <span className="text-sm tracking-widest uppercase text-bloom-primary">
              Get in Touch
            </span>

            <h2 className="font-serif text-3xl text-bloom-heading mt-2">
              {" "}
              We'd Love to Hear From You{" "}
            </h2>

            <p className="text-bloom-body mt-3 leading-relaxed">
              {" "}
              Have a question or need help choosing the perfect flowers? We're
              always happy to help!
            </p>

            <div className="mt-8 space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="bg-bloom-secondary-soft p-3 rounded-full">
                  <span>📍</span>
                </div>

                <div>
                  <h3 className="font-semibold text-bloom-heading">
                    Our Address
                  </h3>
                  <p className="text-bloom-body mt-1">
                    123 Bloom Street, Floral City, FL 12345
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-bloom-secondary-soft p-3 rounded-full">
                  <span>📞</span>
                </div>

                <div>
                  <h3 className="font-semibold text-bloom-heading">
                    Phone Number
                  </h3>
                  <a
                    href="tel:+1234567890"
                    className="text-bloom-body hover:text-bloom-primary transition"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-bloom-secondary-soft p-3 rounded-full">
                  <span>✉️</span>
                </div>

                <div>
                  <h3 className="font-semibold text-bloom-heading">
                    Email Address
                  </h3>
                  <a
                    href="mailto:info@bloomfloral.com"
                    className="text-bloom-body hover:text-bloom-primary transition"
                  >
                    info@bloomfloral.com
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="bg-bloom-secondary-soft p-3 rounded-full">
                  <span>🕒</span>
                </div>

                <div>
                  <h3 className="font-semibold text-bloom-heading">
                    Working Hours
                  </h3>
                  <p className="text-bloom-body mt-1">
                    Monday - Friday
                    <br />
                    9:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8 pt-6 border-t border-bloom-border">
              <h3 className="font-serif text-xl text-bloom-heading">
                Follow Our Journey
              </h3>

              <div className="flex gap-5 mt-4">
                <a
                  href="https://www.facebook.com/bloomfloral"
                  className="text-bloom-primary hover:underline"
                >
                  Facebook
                </a>

                <a
                  href="https://www.instagram.com/bloomfloral"
                  className="text-bloom-primary hover:underline"
                >
                  Instagram
                </a>

                <a
                  href="https://www.twitter.com/bloomfloral"
                  className="text-bloom-primary hover:underline"
                >
                  Twitter
                </a>
              </div>
            </div>
          </section>

          {/* Map */}
          <section className="bg-white rounded-2xl shadow-sm border border-bloom-border p-8">
            <span className="text-sm tracking-widest uppercase text-bloom-primary">
              Our Location
            </span>

            <h2 className="font-serif text-3xl text-bloom-heading mt-2">
              Find Our Shop
            </h2>

            <p className="text-bloom-body mt-3">
              We'd love to welcome you to our little floral world.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl h-80 md:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019123456789!2d-122.419415484681!3d37.7749297797596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c12345678%3A0xabcdef1234567890!2sBloom%20Floral%20Shop!5e0!3m2!1sen!2sus!4v1612345678901"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </section>
        </div>
      </main>


    </div>
  );
}