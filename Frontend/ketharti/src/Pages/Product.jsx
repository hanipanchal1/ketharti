import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import heroProducts from '../assets/hero-products.jpg'
import { lenis } from '../fx.js'
import { useSeo } from '../hooks/useSeo.js'
import P0 from '../assets/Packaging.avif'
import P1 from '../assets/prod-p1.jpg'
import P2 from '../assets/prod-p2.jpg'
import H0 from '../assets/Handicraft.avif'
import H1 from '../assets/h1.avif'
import H2 from '../assets/h2.avif'
import H3 from '../assets/h3.avif'
import H4 from '../assets/h4.avif'
import H5 from '../assets/h5.avif'
import H6 from '../assets/h6.jpeg'
import B0 from '../assets/Biodegradable.jpg'
import B1 from '../assets/prod-b1.jpg'
import B2 from '../assets/b2.jpg'
import B3 from '../assets/b3.avif'
import S0 from '../assets/Spices.avif'
import S1 from '../assets/s1.jpeg'
import S2 from '../assets/s2.jpg'
import S3 from '../assets/s3.jpg'
import S4 from '../assets/s4.avif'
import S5 from '../assets/s5.jpg'
import S6 from '../assets/s6.jpg'
import S7 from '../assets/s7.avif'
import A0 from '../assets/Agriculture.avif'
import A1 from '../assets/a1.webp'
import A2 from '../assets/a2.jpg'
import A3 from '../assets/a3.webp'
import A4 from '../assets/a4.avif'
import A5 from '../assets/a5.avif'
import A6 from '../assets/a6.webp'
import A7 from '../assets/a7.avif'

const categories = [
  "All lines",
  "Packaging",
  "Spices",
  "Agriculture",
  "Biodegradable",
  "Handicraft",
];

const productSections = [
  {
    category: "Packaging",
    heading: "Packaging material",
    subtitle: "Jute, corrugated and cotton packing that protects goods over long sea routes.",
    bannerImage: P0,
    items: [
      {
        id: 1,
        title: "Jute sacks and bags",
        desc: "Durable plain or custom-printed hessian sacks ideal for produce, coffee, and retail packaging.",
        packing: "Bales of 500",
        moq: "5,000 pieces",
        image: P1,
      },
      {
        id: 2,
        title: "Corrugated rolls & Box",
        desc: "Heavy-duty two-ply flute rolls and sturdy boxes engineered for wrapping, cushioning, and transit protection.",
        packing: "Wrapped rolls",
        moq: "1 x 20 ft container",
        image: P2,
      },
    ],
  },
  {
    category: "Handicraft",
    heading: "Handicraft products",
    subtitle: "Woven, printed and beaten by hand in workshops across India,",
    bannerImage: H0,
    items: [
      {
        id: 1,
        title: "Coiled grass baskets",
        desc: "Handwoven natural grass storage and table baskets accented with traditional dyed band patterns.",
        packing: "Nested in cartons",
        moq: "500 pieces",
        image: H1,
      },
      {
        id: 2,
        title: "Coiled grass baskets",
        desc: "Artisanal coiled grass utility baskets crafted for home organization and eco-friendly decor.",
        packing: "Nested in cartons",
        moq: "700 pieces",
        image: H2,
      },      
      {
        id: 3,
        title: "Block-printed textiles",
        desc: "Hand-stamped cotton fabric sold by the metre or finished as table linen with natural dyes.",
        packing: "Rolled, poly-lined",
        moq: "1,000 metres",
        image: H3,
      },
      {
        id: 4,
        title: "Block-printed textiles",
        desc: "Traditional woodblock-printed cotton textiles featuring crisp artisan motifs and breathable weave.",
        packing: "Rolled, poly-lined",
        moq: "1,200 metres",
        image: H4,
      },
      {
        id: 5,
        title: "Hammered brassware",
        desc: "Hand-beaten brass bowls, trays, and vessels finished with a warm, textured artisanal sheen.",
        packing: "Individually boxed",
        moq: "300 pieces",
        image: H5,
      },
      {
        id: 6,
        title: "Hammered brassware",
        desc: "Export-grade hammered brass servingware and decor pieces crafted by skilled Indian metalworkers.",
        packing: "Individually boxed",
        moq: "3,000 pieces",
        image: H6,
      },
    ],
  },
  {
    category: "Biodegradable",
    heading: "Biodegradable products",
    subtitle: "Tableware and everyday items made from leaf, bamboo and plant fibre.",
    bannerImage: B0,
    items: [
      {
        id: 1,
        title: "Areca leaf plates",
        desc: "Sturdy, compostable round and square plates heat-pressed from naturally fallen palm sheaths.",
        packing: "Shrink packs of 25",
        moq: "20,000 pieces",
        image: B1,
      },
      {
        id: 2,
        title: "Compostable Bag",
        desc: "Plant-based biodegradable carry and packaging bags designed to break down cleanly without plastic residue.",
        packing: "Boxes of 100",
        moq: "10,000 pieces",
        image: B2,
      },
    ],
  },
  {
    category: "Spices",
    heading: "Spices and foods",
    subtitle: "Whole and ground spices, cleaned, graded and sealed for freshness.",
    bannerImage: S0,
    items: [
      {
        id: 1,
        title: "Turmeric powder",
        desc: "Vibrant, finely ground turmeric powder with lab-tested curcumin levels stated for every export lot.",
        packing: "25 kg lined bags",
        moq: "1 tonne",
        image: S1,
      },
      {
        id: 2,
        title: "Red chilli powder",
        desc: "Richly coloured red chilli powder available from mild to high-heat grades, matched to your sample.",
        packing: "25 kg lined bags",
        moq: "1 tonne",
        image: S3,
      },
      {
        id: 3,
        title: "Garam masala powder",
        desc: "Aromatic blended spice mix roasted and ground from whole Indian spices for authentic flavour.",
        packing: "25 or 50 kg bags",
        moq: "1 tonne",
        image: S2,
      },
      {
        id: 4,
        title: "Onion",
        desc: "Fresh, firm red and white export-grade onions graded by bulb size, cured, and packed for sea transit.",
        packing: "5 kg vacuum packs",
        moq: "200 kg",
        image: S4,
      },
      {
        id: 5,
        title: "Onion powder",
        desc: "Dehydrated, finely milled onion powder offering concentrated savoury aroma and long shelf stability.",
        packing: "5 kg vacuum packs",
        moq: "200 kg",
        image: S5,
      },
      {
        id: 6,
        title: "Garlic powder",
        desc: "Pure dehydrated garlic powder ground from selected cloves for consistent flavour in food manufacturing.",
        packing: "5 kg vacuum packs",
        moq: "200 kg",
        image: S6,
      },
      {
        id: 7,
        title: "Cumin",
        desc: "Machine-cleaned, aromatic whole cumin seeds sourced from Gujarat growing belts with high oil content.",
        packing: "5 kg vacuum packs",
        moq: "200 kg",
        image: S7,
      },
    ],
  },
  {
    category: "Agriculture",
    heading: "Agriculture products",
    subtitle: "Grains, pulses and oilseeds sourced at harvest and packed to order.",
    bannerImage: A0,
    items: [
      {
        id: 1,
        title: "Wheat",
        desc: "Clean, moisture-checked milling and food-grade wheat sourced directly from major Indian grain belts.",
        packing: "50 kg bags or bulk",
        moq: "1 x 20 ft container",
        image: A1,
      },
      {
        id: 2,
        title: "Rice",
        desc: "Aromatic long-grain basmati and versatile non-basmati rice varieties, sortex-cleaned and graded.",
        packing: "5 to 50 kg bags",
        moq: "1 x 20 ft container",
        image: A2,
      },
      {
        id: 3,
        title: "Groundnuts",
        desc: "Hand-picked Java and bold groundnut kernels selected for uniform count, low moisture, and crispness.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A4,
      },
      {
        id: 4,
        title: "Pulse",
        desc: "Cleaned, whole and split Indian pulses graded for uniform size, cooking quality, and export purity.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A6,
      },
      {
        id: 5,
        title: "Corn",
        desc: "Sun-dried yellow and white maize kernels machine-cleaned and moisture-checked for feed or food use.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A7,
      },
      {
        id: 6,
        title: "Pearl Millet",
        desc: "Nutrient-rich, machine-cleaned pearl millet (bajra) grains packed to preserve freshness in bulk transit.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A5,
      },
      {
        id: 7,
        title: "Chickpeas",
        desc: "Bold, uniform Kabuli and Desi chickpeas sorted for size, colour, and clean export specifications.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A3,
      },
    ],
  },
];

const Product = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All lines");
  const [quickViewItem, setQuickViewItem] = useState(null);

  useSeo({
    title: 'Products | Ketharti Venture',
    description:
      'Explore export-grade Indian packaging material, handicrafts, biodegradable tableware, spices, and agricultural products.',
    path: '/products',
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => lenis?.resize());
    return () => cancelAnimationFrame(id);
  }, [activeCategory]);

  useEffect(() => {
    if (!quickViewItem) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [quickViewItem]);

  const visibleSections =
    activeCategory === "All lines"
      ? productSections
      : productSections.filter((sec) => sec.category === activeCategory);

  return (
    <div>
      <PageHead
        standalone
        src={heroProducts}
        title="Our products"
        text="Specifications, packing and minimum order are indicative. Your quotation confirms them."
      />

      {/* Category Tabs */}
      <div className="border-b border-gray-200 px-4 sm:px-10 md:px-20">
        <ul className="flex overflow-x-auto overflow-y-hidden scrollbar-none sm:flex-wrap gap-6 sm:gap-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <li key={cat} className="shrink-0">
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={`py-4 sm:py-5 text-xs sm:text-sm whitespace-nowrap transition-colors font-optima cursor-pointer border-b-2 ${
                    isActive
                      ? "border-[#c89d42] text-gray-900 font-semibold"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {cat}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Product Sections */}
      <div className="px-4 sm:px-10 md:px-20 py-8 sm:py-12 flex flex-col gap-10 sm:gap-16">
        {visibleSections.map((section) => (
          <section key={section.category}>
            <div className="relative h-52 sm:h-64 md:h-85 rounded-2xl md:rounded-4xl overflow-hidden mb-6 md:mb-8">
              <img
                src={section.bannerImage}
                alt={section.heading}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#060d1c]/95 via-[#060d1c]/40 to-transparent flex flex-col justify-end p-5 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-serif text-white">
                  {section.heading}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-1.5 sm:mt-2 max-w-xl">
                  {section.subtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative group rounded-xl overflow-hidden aspect-square mb-4 bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setQuickViewItem({
                            ...item,
                            productLine: section.heading,
                          })
                        }
                        className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 bg-white/95 text-[#0a173d] text-xs font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-md hover:bg-white cursor-pointer whitespace-nowrap"
                      >
                        Quick view
                      </button>
                    </div>

                    <h3 className="text-lg sm:text-xl font-serif text-[#0a173d]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                    <button
                      onClick={() => navigate("/contact")}
                      className="mt-4 pb-1 text-xs font-semibold text-[#0a173d] border-b border-[#c89d42] hover:text-[#c89d42] transition cursor-pointer"
                    >
                      Enquire about this
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Quick View Modal */}
      {quickViewItem && (
        <div
          onClick={() => setQuickViewItem(null)}
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-[#060d1c]/55 backdrop-blur-md flex justify-center md:justify-end items-center p-4 md:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-md max-h-[92vh] overflow-y-auto p-4 sm:p-5 shadow-2xl flex flex-col justify-between relative"
          >
            <button
              type="button"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close quick view"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-10 w-8 h-8 rounded-full bg-white/90 text-[#0a173d] flex items-center justify-center shadow hover:bg-white cursor-pointer"
            >
              ✕
            </button>

            <div>
              <div className="rounded-xl sm:rounded-2xl overflow-hidden aspect-4/3 bg-gray-100 mb-4 sm:mb-5">
                <img
                  src={quickViewItem.image}
                  alt={quickViewItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-[#0a173d]">
                {quickViewItem.title}
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                {quickViewItem.desc}
              </p>

              <div className="mt-5">
                <div className="flex justify-between py-3 border-t border-gray-100 text-xs">
                  <span className="text-gray-400">Product line</span>
                  <span className="font-semibold text-[#0a173d]">
                    {quickViewItem.productLine}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setQuickViewItem(null);
                navigate("/contact");
              }}
              className="mt-6 w-full sm:w-fit px-6 py-3 rounded-full bg-[#0a173d] text-white text-xs font-medium hover:bg-[#132559] transition cursor-pointer"
            >
              Enquire about this
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product