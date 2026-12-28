import React, { useEffect, useState } from "react";
import PageHead from "../components/PageHead.jsx";
import heroContact from "../assets/hero-contact.jpg";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { lenis } from "../fx.js";
import { useSeo } from "../hooks/useSeo.js";

const productOptionsByCategory = {
  packaging: ["Jute sacks and bags", "Corrugated rolls & Box"],
  handicraft: [
    "Coiled grass baskets",
    "Block-printed textiles",
    "Hammered brassware",
  ],
  biodegradable: ["Areca leaf plates", "Compostable Bag"],
  spices: [
    "Turmeric powder",
    "Red chilli powder",
    "Garam masala powder",
    "Onion",
    "Onion powder",
    "Garlic powder",
    "Cumin",
  ],
  agriculture: [
    "Wheat",
    "Rice",
    "Chickpeas",
    "Groundnuts",
    "Pearl Millet",
    "Pulse",
    "Corn",
  ],
};

const faqItems = [
  {
    question: "Can I order samples first?",
    answer:
      "Yes. We dispatch product samples for quality and specification approval before bulk production begins.",
  },
  {
    question: "Can I mix products in one container?",
    answer:
      "Yes. You can combine multiple product lines into a single FCL or LCL shipment, subject to packing compatibility.",
  },
  {
    question: "Which shipping terms do you quote?",
    answer:
      "We quote FOB, CIF, and EXW depending on your destination port and freight preference.",
  },
  {
    question: "Can you pack under my brand?",
    answer:
      "Yes. Private-label packaging, custom printing, and bespoke carton or pouch sizes are available on bulk orders.",
  },
];

const inputClass =
  "w-full bg-[#f2f3f0] text-[#04123d] py-3.5 sm:py-4 rounded-2xl px-5 border border-transparent focus:outline-none focus:border-[#d4a64a] focus:bg-white transition";

const Contact = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProductName, setSelectedProductName] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useSeo({
    title: "Contact Us | Ketharti Venture",
    description:
      "Request an export quotation from Ketharti Ventures Pvt. Ltd. Share your product, quantity, and destination port.",
    path: "/contact",
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => lenis?.resize());
    return () => cancelAnimationFrame(id);
  }, [selectedCategory, openFaqIndex]);

  const productNames = productOptionsByCategory[selectedCategory] || [];

  return (
    <div>
      <PageHead
        standalone
        src={heroContact}
        title="Contact us"
        text="Share the product, quantity and destination, and we can quote accurately."
        style={{ paddingBottom: "clamp(96px, 10vw, 136px)" }}
      />

      {/* Quick Contact Cards */}
      <div className="relative z-10 -mt-12 px-6 sm:px-10 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-white">
          <a
            href="mailto:info@kethartiventures.com"
            className="flex flex-col gap-1 bg-linear-to-r/hsl from-[#09226e] to-[#091128] px-6 sm:px-7 py-5 border border-[#f2cf75] rounded-2xl hover:brightness-110 transition cursor-pointer"
          >
            <h2 className="text-lg sm:text-xl">Email us</h2>
            <p className="text-[#d4a64a] text-[13px] break-all">
              info@kethartiventures.com
            </p>
          </a>

          <a
            href="tel:+919998130623"
            className="flex flex-col gap-1 bg-linear-to-r/decreasing from-[#091128] to-[#09226e] px-6 sm:px-7 py-5 border border-[#f2cf75] rounded-2xl hover:brightness-110 transition cursor-pointer"
          >
            <h2 className="text-lg sm:text-xl">Call us</h2>
            <p className="text-[#d4a64a] text-[13px]">+91 99981 30623</p>
          </a>

          <a
            href="https://wa.me/919998130623"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 bg-linear-to-r from-[#091128] to-[#0e2979] px-6 sm:px-7 py-5 border border-[#f2cf75] rounded-2xl hover:brightness-110 transition cursor-pointer"
          >
            <h2 className="text-lg sm:text-xl">WhatsApp</h2>
            <p className="text-[#d4a64a] text-[13px]">Start a chat</p>
          </a>
        </div>
      </div>

      {/* Enquiry Form + Export Desk */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 md:px-20 py-14 sm:py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-7 flex flex-col gap-5 text-[#04123d] font-medium"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">Your name</label>
              <input type="text" className={inputClass} />
            </div>
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">Company</label>
              <input type="text" className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">Email</label>
              <input type="email" className={inputClass} />
            </div>
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">Product</label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setSelectedProductName("");
                  }}
                  className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                >
                  <option value="" disabled>
                    Choose a product
                  </option>
                  <option value="packaging">Packaging</option>
                  <option value="handicraft">Handicraft</option>
                  <option value="biodegradable">Biodegradable</option>
                  <option value="spices">Spices</option>
                  <option value="agriculture">Agriculture</option>
                </select>
                <svg
                  className="w-5 h-5 text-[#1e293b] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {selectedCategory && (
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">Product name</label>
              <div className="relative">
                <select
                  value={selectedProductName}
                  onChange={(e) => setSelectedProductName(e.target.value)}
                  className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                >
                  <option value="" disabled>
                    Choose a product name
                  </option>
                  {productNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <svg
                  className="w-5 h-5 text-[#1e293b] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">Quantity</label>
              <input
                type="text"
                placeholder="e.g. 5 tonnes"
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-2.5">
              <label className="text-sm text-[#1e293b]">
                Destination port or country
              </label>
              <input type="text" className={inputClass} />
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <label className="text-sm text-[#1e293b]">Details</label>
            <textarea
              rows={4}
              placeholder="Grade, size, packing, delivery date"
              className={`${inputClass} resize-y`}
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full sm:w-fit bg-[#04123d] hover:bg-[#0a1f61] transition font-medium text-white py-3.5 sm:py-4 rounded-full px-9 cursor-pointer"
            >
              Prepare enquiry
            </button>
          </div>
        </form>

        {/* Export Desk Card */}
        <div className="lg:col-span-5 w-full bg-[#04123d] rounded-3xl shadow-[0_-4px_0_0_#d4a64a] text-white py-8 sm:py-10 px-6 sm:px-10 flex flex-col gap-5">
          <h2 className="text-2xl sm:text-3xl font-serif">Export desk</h2>

          <div className="flex flex-col gap-1">
            <h3 className="text-[#d4a64a] text-sm sm:text-[15px]">Email</h3>
            <p className="text-sm sm:text-base break-all">
              info@kethartiventures.com
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-[#d4a64a] text-sm sm:text-[15px]">
              Phone and WhatsApp
            </h3>
            <p className="text-sm sm:text-base">+91 99981 30623</p>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-[#d4a64a] text-sm sm:text-[15px]">Office</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              At Sedrasan, Palanpur, B.K
              <br />
              Gujarat 385520
              <br />
              India
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-[#d4a64a] text-sm sm:text-[15px]">Hours</h3>
            <p className="text-sm sm:text-base">
              Monday to Saturday, 10:00 to 18:30 IST
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[#d4a64a] text-sm sm:text-[15px]">Follow us</p>
            <div className="flex gap-3 text-xl">
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-[#d4a64a] border border-gray-400 rounded-xl p-2 transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-[#d4a64a] border border-gray-400 rounded-xl p-2 transition-colors"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://wa.me/919998130623"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="hover:text-[#d4a64a] border border-gray-400 rounded-xl p-2 transition-colors"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#f2f3f0] w-full px-6 sm:px-10 md:px-20 py-14 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#04123d]">
              Before you write
            </h2>
          </div>

          <div className="lg:col-span-7 w-full">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="border-b-2 border-[#0f1d2e]/20 w-full"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex py-4 sm:py-5 text-lg sm:text-xl md:text-2xl justify-between items-center gap-4 w-full text-left text-[#04123d] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`text-[#d4a64a] text-2xl shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#4a5568] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
