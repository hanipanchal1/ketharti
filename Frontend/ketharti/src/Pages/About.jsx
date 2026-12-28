import React from "react";
import PageHead from "../components/PageHead.jsx";
import heroAbout from "../assets/hero-about.jpg";
import about1 from "../assets/about-1.avif";
import { useSeo } from "../hooks/useSeo.js";

const missionPillars = [
  {
    number: "01.",
    title: "Our Mission",
    desc: "To simplify international trade by connecting global buyers with dependable suppliers, delivering quality products, transparent business practices and reliable trade solutions.",
  },
  {
    number: "02.",
    title: "Our Vision",
    desc: "To build a globally respected trading enterprise that connects industries, markets and opportunities across continents.",
  },
  {
    number: "03.",
    title: "Our Philosophy",
    desc: "Trust before transactions. Relationships before profits. Growth through consistency.",
  },
];

const commitments = [
  {
    title: "What you approve is what ships",
    desc: "The sample you sign off is the reference for production and inspection.",
  },
  {
    title: "Plain terms in writing",
    desc: "Price, packing, payment terms and delivery basis are stated in the quotation.",
  },
  {
    title: "One contact per order",
    desc: "The same person follows your order from first message to documents.",
  },
];

const orderStages = [
  {
    step: "1",
    title: "Enquiry",
    desc: "Tell us the product, quantity, packing and destination port.",
  },
  {
    step: "2",
    title: "Sample",
    desc: "We send a sample and a written quotation for you to approve.",
  },
  {
    step: "3",
    title: "Production",
    desc: "Your order is sourced, made and packed to the approved sample.",
  },
  {
    step: "4",
    title: "Inspection",
    desc: "Goods are checked before loading, and you see photos of the lot.",
  },
  {
    step: "5",
    title: "Shipment",
    desc: "We book freight and send the export documents for clearance.",
  },
];

const shippingLines = [
  "Packaging material",
  "Handicraft products",
  "Biodegradable products",
  "Spices and foods",
  "Agriculture products",
];

const About = () => {
  useSeo({
    title: "About Us | Ketharti Venture",
    description:
      "Learn about Ketharti Ventures Pvt. Ltd., an India-based export house connecting global buyers with verified suppliers and growers.",
    path: "/about",
  });
  return (
    <div>
      <PageHead
        standalone
        src={heroAbout}
        title="About Ketharti Venture"
        text="An export house based in India, working with makers, processors and growers."
      />

      {/* Intro Section */}
      <section className="py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-25 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center font-serif">
        <div className="rounded-t-xl overflow-hidden w-full max-w-md mx-auto lg:mx-0">
          <img
            className="w-full h-80 sm:h-110 lg:h-130 object-cover"
            src={about1}
            alt="Ketharti Venture sourcing"
          />
        </div>
        <div className="flex flex-col justify-center gap-5 max-w-xl">
          <h2 className="text-3xl sm:text-4xl text-[#0a173d] leading-snug">
            We stand between the source and your warehouse.
          </h2>
          <p className="font-sans text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
            Ketharti Ventures Private Limited is an India-based international
            trading and sourcing enterprise delivering verified supply chains
            across industrial, agricultural, and multi-commodity markets.
          </p>
          <p className="font-sans text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
            We work across five lines that travel well together: packaging,
            handicrafts, biodegradable ware, spices and foods, and agriculture
            products.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-[#f4f3ef] w-full py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-25">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="w-16 h-0.5 bg-[#c89d42] mb-4" />
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#a88232] mb-2">
              Our Identity
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#0a173d] leading-tight">
              Who We Are
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-5 max-w-3xl">
            <p className="font-serif text-lg sm:text-xl md:text-2xl text-[#0a173d] leading-snug">
              International commerce depends on precision—getting the right
              specification, from the right origin, on schedule, without
              friction. Ketharti Ventures operates at that intersection.
            </p>
            <p className="font-sans text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
              Headquartered in India and serving partners worldwide, we execute
              two-way imports, exports, and strategic procurement for B2B
              buyers, manufacturers, and distributors. Whether sourcing raw
              materials into growing industries or supplying verified Indian
              commodities to international destinations, we bring institutional
              discipline and straightforward accountability to every transaction.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 px-6 sm:px-10 md:px-25 py-12 sm:py-16 md:py-20 font-serif text-center">
        <div className="flex flex-col justify-center items-center gap-2">
          <span className="text-6xl sm:text-7xl lg:text-9xl text-[#04123d]">
            5
          </span>
          <p className="text-sm sm:text-base text-[#4a5568]">product lines</p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <span className="text-6xl sm:text-7xl lg:text-9xl text-[#04123d]">
            18
          </span>
          <p className="text-sm sm:text-base text-[#4a5568]">product listed</p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <span className="text-6xl sm:text-7xl lg:text-9xl text-[#04123d]">
            5
          </span>
          <p className="text-sm sm:text-base text-[#4a5568]">order stages</p>
        </div>
      </section>

      {/* Mission, Vision & Philosophy */}
      <section className="bg-[#f4f3ef] w-full py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-25">
        <h2 className="text-3xl sm:text-4xl font-serif text-[#0a173d] mb-8 sm:mb-12">
          Our mission, vision and philosophy
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {missionPillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group bg-white/60 border border-[#0a173d]/20 rounded-2xl p-6 sm:p-8 flex flex-col gap-4 hover:bg-[#0a173d] hover:border-[#d4a64a] transition-all duration-300"
            >
              <span className="font-serif text-3xl sm:text-4xl text-[#d4a64a] group-hover:text-[#cbd5e1] transition-colors">
                {pillar.number}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#0a173d] group-hover:text-[#d4a64a] transition-colors">
                {pillar.title}
              </h3>
              <p className="font-sans text-sm text-[#4a5568] leading-relaxed group-hover:text-white/85 transition-colors">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-signature text-4xl sm:text-5xl text-[#182a62]">
            Ketul Chaudhary
          </h3>
          <p className="font-sans text-sm text-[#4a5568] mt-1">
            <i>
              Founder - <strong>Ketharti Ventures Pvt. Ltd.</strong>
            </i>
          </p>
        </div>
      </section>

      {/* What You Can Hold Us To */}
      <section className="bg-[#0a173d] w-full py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-25 text-white font-serif flex flex-col gap-8">
        <h2 className="text-3xl sm:text-4xl">What you can hold us to</h2>
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-5">
          {commitments.map((item) => (
            <div
              key={item.title}
              className="bg-[#091229] px-6 sm:px-10 py-6 sm:py-7 border border-[#d4a64a] rounded-2xl flex flex-col gap-2.5 hover:bg-[#09216c] transition-colors"
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl">{item.title}</h3>
              <p className="text-xs sm:text-[13px] font-sans text-white/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How An Order Moves */}
      <section className="bg-[#f4f3ef] w-full py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-25">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-serif text-[#0a173d]">
            How an order moves
          </h2>
          <p className="text-[13px] font-sans text-[#4a5568] max-w-xs leading-relaxed">
            Five stages, in this order, with your approval before anything is
            produced.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {orderStages.map((stage) => (
            <div
              key={stage.step}
              className="border-t border-[#c89d42] pt-5 flex flex-col gap-3"
            >
              <span className="text-4xl sm:text-5xl font-serif text-[#a88232]">
                {stage.step}
              </span>
              <h3 className="text-lg font-serif text-[#0a173d]">
                {stage.title}
              </h3>
              <p className="text-[13px] font-sans text-[#4a5568] leading-relaxed">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Explore What We Ship */}
      <section className="w-full px-6 sm:px-10 md:px-25 py-12 sm:py-16 flex flex-col gap-6 font-serif">
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#04123d]">
          Explore what we ship
        </h2>
        <div>
          {shippingLines.map((line) => (
            <div
              key={line}
              className="text-[#04123d] flex py-4 sm:py-5 border-b-2 text-xl sm:text-2xl md:text-3xl justify-between border-[#0f1d2e]/20 w-full"
            >
              <span>{line}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
