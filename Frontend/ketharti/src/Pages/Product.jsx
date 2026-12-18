import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../componets/Nav'
import product_bg from '../assets/product-bg.avif'
import P0 from '../assets/Packaging.avif'
import P1 from '../assets/p1.avif'
import P2 from '../assets/p2.avif'
import P3 from '../assets/p3.jpeg'
import P4 from '../assets/p4.avif'
import H0 from '../assets/Handicraft.avif'
import H1 from '../assets/h1.avif'
import H2 from '../assets/h2.avif'
import H3 from '../assets/h3.avif'
import H4 from '../assets/h4.avif'
import H5 from '../assets/h5.avif'
import H6 from '../assets/h6.jpeg'
import B0 from '../assets/Biodegradable.jpg'
import B1 from '../assets/b1.webp'
import B2 from '../assets/b2.jpg'
import B3 from '../assets/b3.avif'
import S0 from '../assets/Spices.avif'
import S1 from '../assets/s1.jpeg'
import S2 from '../assets/s2.jpg'
import S3 from '../assets/s3.jpg'
import S4 from '../assets/s4.jpg'
import A0 from '../assets/Agriculture.avif'
import A1 from '../assets/a1.webp'
import A2 from '../assets/a2.jpg'
import A3 from '../assets/a3.webp'
import A4 from '../assets/a4.avif'

const categories = [
  "All lines",
  "Packaging",
  "Handicraft",
  "Biodegradable",
  "Spices",
  "Agriculture",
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
        desc: "Plain or printed hessian for produce, coffee and retail.",
        packing: "Bales of 500",
        moq: "5,000 pieces",
        image: P1,
      },
      {
        id: 2,
        title: "Corrugated rolls",
        desc: "Two-ply flute rolls for wrapping and void protection.",
        packing: "Wrapped rolls",
        moq: "1 x 20 ft container",
        image: P2,
      },
      {
        id: 3,
        title: "Cotton pouches",
        desc: "Drawstring pouches in natural or bleached cotton.",
        packing: "Cartons of 1,000",
        moq: "3,000 pieces",
        image: P4,
      },
      {
        id: 4,
        title: "Corrugated rolls",
        desc: "Two-ply flute rolls for wrapping and void protection.",
        packing: "Wrapped rolls",
        moq: "1 x 20 ft container",
        image: P3,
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
        desc: "Storage and table baskets with dyed band patterns.",
        packing: "Nested in cartons",
        moq: "500 pieces",
        image: H1,
      },
      {
        id: 2,
        title: "Coiled grass baskets",
        desc: "Storage and table baskets with dyed band patterns.",
        packing: "Nested in cartons",
        moq: "700 pieces",
        image: H2,
      },      
      {
        id: 3,
        title: "Block-printed textiles",
        desc: "Hand-stamped cotton by the matre or as table line.",
        packing: "Rolled, poly-lined",
        moq: "1,000 metres",
        image: H3,
      },
      {
        id: 4,
        title: "Block-printed textiles",
        desc: "Hand-stamped cotton by the matre or as table line.",
        packing: "Rolled, poly-lined",
        moq: "1,200 metres",
        image: H4,
      },
      {
        id: 5,
        title: "Hammered brassware",
        desc: "Bowls, trays and vessles with a hand-beaten finish.",
        packing: "Individually boxed",
        moq: "300 pieces",
        image: H5,
      },
      {
        id: 6,
        title: "Hammered brassware",
        desc: "Bowls, trays and vessles with a hand-beaten finish.",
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
        desc: "Pressed from fallen palm sheaths, round and square.",
        packing: "Shrink packs of 25",
        moq: "20,000 pieces",
        image: B1,
      },
      {
        id: 2,
        title: "Bamboo straws",
        desc: "Cut, cleaned and cured straws in set lengths.",
        packing: "Boxes of 100",
        moq: "10,000 pieces",
        image: B2,
      },
      {
        id: 3,
        title: "Cotton carry bags",
        desc: "Reusable shopping bags, printed to order.",
        packing: "Cartons of 250",
        moq: "3,000 pieces",
        image: B3,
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
        desc: "Finely ground, with curcumin level stated per lot.",
        packing: "25 kg lined bags",
        moq: "1 tonne",
        image: S1,
      },
      {
        id: 2,
        title: "Red chilli powder",
        desc: "Mild to hot grades, matched to your sample.",
        packing: "25 kg lined bags",
        moq: "1 tonne",
        image: S3,
      },
      {
        id: 3,
        title: "Garam masala powder",
        desc: "Machine-cleaned whole seed from Gujarat growing belts.",
        packing: "25 or 50 kg bags",
        moq: "1 tonne",
        image: S2,
      },
      {
        id: 4,
        title: "Green cardamom",
        desc: "Graded by pod size and colour.",
        packing: "5 kg vacuum packs",
        moq: "200 kg",
        image: S4,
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
        desc: "Milling wheat, cleaned and moisture-checked.",
        packing: "50 kg bags or bulk",
        moq: "1 x 20 ft container",
        image: A1,
      },
      {
        id: 2,
        title: "Rice",
        desc: "Long-grain basmati and non-basmati varieties.",
        packing: "5 to 50 kg bags",
        moq: "1 x 20 ft container",
        image: A2,
      },
      {
        id: 3,
        title: "Chickpeas",
        desc: "Kabuli and desi types, sized by count.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A3,
      },
      {
        id: 4,
        title: "Groundnuts",
        desc: "Java and bold kernels, hand-picked and selected.",
        packing: "25 or 50 kg bags",
        moq: "5 tonnes",
        image: A4,
      },
    ],
  },
];

const Product = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All lines");
  const [quickViewItem, setQuickViewItem] = useState(null);

  const visibleSections =
    activeCategory === "All lines"
      ? productSections
      : productSections.filter((sec) => sec.category === activeCategory);

  return (
    <div>
      <div
      className="w-full h-166 bg-cover bg-center flex flex-col justify-between"
      style={{
        backgroundImage: `linear-gradient(to left, rgba(16, 29, 40, 0.55), rgba(16, 29, 40, 0.90)), url(${product_bg})`,
      }}
    >
      <Nav />
      <div className="px-20 text-white flex flex-col items-start gap-7 py-30 font-serif">
        <h1 className="text-8xl font-optima-regular">Our products</h1>
        <p className='text-[15px]'>Specifications, packing and minimum order are indicative. Your <br /> quotation confirms them</p>
      </div>
    </div>

      <div className="border-b border-gray-200 px-6 md:px-20">
        <ul className="flex flex-wrap gap-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <li key={cat}>
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={`py-5 text-sm transition-colors font-optima cursor-pointer border-b-2 -mb-px ${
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

<div className="px-6 md:px-20 py-12 flex flex-col gap-16">
  {visibleSections.map((section) => (
    <section key={section.category}>
      
      <div className="relative h-85 rounded-4xl mb-8">
        <img
          src={section.bannerImage}
          alt={section.heading}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#060d1c]/95 via-[#060d1c]/40 to-transparent flex flex-col justify-end p-8">
          <h2 className="text-3xl font-serif text-white">{section.heading}</h2>
          <p className="text-xs text-white/80 mt-2 max-w-xl">
            {section.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    setQuickViewItem({ ...item, productLine: section.heading })
                  }
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 text-[#0a173d] text-xs font-medium px-5 py-2.5 rounded-full shadow-md hover:bg-white cursor-pointer whitespace-nowrap"
                >
                  Quick view
                </button>
              </div>

              <h3 className="text-xl font-serif text-[#0a173d]">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="mt-5">
              <div className="flex justify-between py-2.5 border-t border-gray-100 text-xs">
                <span className="text-gray-400">Packing</span>
                <span className="font-semibold text-[#0a173d]">{item.packing}</span>
              </div>
              <div className="flex justify-between py-2.5 border-t border-b border-gray-100 text-xs">
                <span className="text-gray-400">Minimum order</span>
                <span className="font-semibold text-[#0a173d]">{item.moq}</span>
              </div>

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

      {quickViewItem && (
        <div
          onClick={() => setQuickViewItem(null)}
          className="fixed inset-0 z-50 bg-[#060d1c]/55 backdrop-blur-md flex justify-end items-center p-4 md:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-md max-h-[92vh] overflow-y-auto p-5 shadow-2xl flex flex-col justify-between relative"
          >
            <button
              type="button"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close quick view"
              className="absolute top-7 right-7 z-10 w-8 h-8 rounded-full bg-white/90 text-[#0a173d] flex items-center justify-center shadow hover:bg-white cursor-pointer"
            >
              ✕
            </button>

            <div>
              <div className="rounded-2xl overflow-hidden aspect-4/3 bg-gray-100 mb-5">
                <img
                  src={quickViewItem.image}
                  alt={quickViewItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-3xl font-serif text-[#0a173d]">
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
                <div className="flex justify-between py-3 border-t border-gray-100 text-xs">
                  <span className="text-gray-400">Packing</span>
                  <span className="font-semibold text-[#0a173d]">
                    {quickViewItem.packing}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-t border-b border-gray-100 text-xs">
                  <span className="text-gray-400">Minimum order</span>
                  <span className="font-semibold text-[#0a173d]">
                    {quickViewItem.moq}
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
              className="mt-6 w-fit px-6 py-3 rounded-full bg-[#0a173d] text-white text-xs font-medium hover:bg-[#132559] transition cursor-pointer"
            >
              Enquire about this
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default Product