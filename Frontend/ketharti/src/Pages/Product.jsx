import React, { useState } from 'react'
import Nav from '../componets/Nav'
import product_bg from '../assets/product-bg.avif'
import P1 from '../assets/p1.avif'
import P2 from '../assets/p2.avif'
import P3 from '../assets/p3.jpeg'
import P4 from '../assets/p4.avif'
import H1 from '../assets/h1.avif'
import H2 from '../assets/h2.avif'
import H3 from '../assets/h3.avif'
import H4 from '../assets/h4.avif'
import H5 from '../assets/h5.avif'
import H6 from '../assets/h6.jpeg'
import B1 from '../assets/b1.webp'
import B2 from '../assets/b2.jpg'
import S1 from '../assets/s1.jpeg'
import S2 from '../assets/s2.jpg'
import S3 from '../assets/s3.jpg'
import S4 from '../assets/s4.jpg'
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
    bannerImage: P1,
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
    ],
  },
  {
    category: "Handicraft",
    heading: "Packaging material",
    subtitle: "Jute, corrugated and cotton packing that protects goods over long sea routes.",
    bannerImage: P1,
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
    ],
  },
  {
    category: "Biodegradable",
    heading: "Packaging material",
    subtitle: "Jute, corrugated and cotton packing that protects goods over long sea routes.",
    bannerImage: P1,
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
    ],
  },
  {
    category: "Spices",
    heading: "Packaging material",
    subtitle: "Jute, corrugated and cotton packing that protects goods over long sea routes.",
    bannerImage: P1,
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
    ],
  },
  {
    category: "Agriculture",
    heading: "Packaging material",
    subtitle: "Jute, corrugated and cotton packing that protects goods over long sea routes.",
    bannerImage: P1,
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
    ],
  },
];

const Product = () => {
  const [activeCategory, setActiveCategory] = useState("All lines");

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
              <div className="rounded-xl overflow-hidden aspect-square mb-4 bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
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

    </div>
  )
}

export default Product