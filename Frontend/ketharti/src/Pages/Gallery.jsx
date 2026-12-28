import React, { useEffect, useState } from "react";
import { lenis } from "../fx.js";
import { useSeo } from "../hooks/useSeo.js";
import P1 from '../assets/prod-p1.jpg'
import P2 from '../assets/prod-p2.jpg'
import H1 from '../assets/h1.avif'
import H2 from '../assets/h2.avif'
import H3 from '../assets/h3.avif'
import H4 from '../assets/h4.avif'
import H5 from '../assets/h5.avif'
import H6 from '../assets/h6.jpeg'
import B1 from '../assets/prod-b1.jpg'
import B2 from '../assets/b2.jpg'
import S1 from '../assets/s1.jpeg'
import S2 from '../assets/s2.jpg'
import S3 from '../assets/s3.jpg'
import S4 from '../assets/s4.avif'
import S5 from '../assets/s5.jpg'
import S6 from '../assets/s6.jpg'
import S7 from '../assets/s7.avif'
import A1 from '../assets/a1.webp'
import A2 from '../assets/a2.jpg'
import A3 from '../assets/a3.webp'
import A4 from '../assets/a4.avif'
import A5 from '../assets/a5.avif'
import A6 from '../assets/a6.webp'
import A7 from '../assets/a7.avif'

import PageHead from "../components/PageHead.jsx";
import heroGallery from "../assets/hero-gallery.jpg";

const categories = [
  "Everything",
  "Packaging",
  "Spices",
  "Agriculture",
  "Biodegradable",
  "Handicraft",
];

const galleryItems = [
  { id: 1, title: "Jute sacks and bags", category: "Packaging", image: P1 },
  { id: 2, title: 'Corrugated rolls & Box', category: 'Packaging', image: P2},
  { id: 3, title: 'Coiled grass baskets ', category: 'Handicraft', image: H1},
  { id: 4, title: 'Coiled grass baskets ', category: 'Handicraft', image: H2},
  { id: 5, title: 'Block-priend textiles ', category: 'Handicraft', image: H3},
  { id: 6, title: 'Block-priend textiles ', category: 'Handicraft', image: H4},
  { id: 7, title: 'Hammered brassware', category: 'Handicraft', image: H5},
  { id: 8, title: 'Hammered brassware', category: 'Handicraft', image: H6},
  { id: 9, title: 'Areca leaf plates ', category: 'Biodegradable', image: B1},
  { id: 10, title: 'Compostable Bag', category: 'Biodegradable', image: B2},
  { id: 11, title: 'Turmeric powder ', category: 'Spices', image: S1},
  { id: 12, title: 'Garam masala powder ', category: 'Spices', image: S2},
  { id: 13, title: 'Red chilli powder ', category: 'Spices', image: S3},
  { id: 14, title: 'Onion', category: 'Spices', image: S4},
  { id: 15, title: 'Onion powder', category: 'Spices', image: S5},
  { id: 16, title: 'Garlic powder', category: 'Spices', image: S6},
  { id: 17, title: 'Cumin', category: 'Spices', image: S7},
  { id: 19, title: 'Wheat', category: 'Agriculture', image: A1},
  { id: 20, title: 'Rice', category: 'Agriculture', image: A2},
  { id: 21, title: 'Groundnuts', category: 'Agriculture', image: A4},
  { id: 22, title: 'Pearl Millet', category: 'Agriculture', image: A5},
  { id: 23, title: 'Pulse', category: 'Agriculture', image: A6},
  { id: 24, title: 'Corn', category: 'Agriculture', image: A7},
  { id: 25, title: 'Chickpeas', category: 'Agriculture', image: A3},
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("Everything");

  useSeo({
    title: "Gallery | Ketharti Venture",
    description:
      "A closer look at the packaging, handicrafts, biodegradable ware, spices, and agricultural produce exported by Ketharti Venture.",
    path: "/gallery",
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => lenis?.resize());
    return () => cancelAnimationFrame(id);
  }, [activeCategory]);

  const filteredItems =
    activeCategory === "Everything"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      <PageHead
        standalone
        src={heroGallery}
        title="Gallery"
        text="A close look at the materials and produce we handle."
      />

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

      <div className="px-6 md:px-20 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="relative group rounded-2xl overflow-hidden aspect-4/3 bg-gray-100"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 p-10 bg-linear-to-t from-[#091128]/85 via-[#091128]/25 to-transparent">
              <p className="text-white text-sm font-medium">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
