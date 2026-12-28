import PageHead from "../components/PageHead.jsx";
import heroBlog from "../assets/hero-blog.jpg";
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
import { useNavigate } from "react-router-dom";

const galleryItems = [
  { id: 1, title: "Jute sacks and bags", desc: "Durable plain or custom-printed hessian sacks ideal for produce, coffee, and retail packaging.", image: P1 },
  { id: 2, title: 'Corrugated rolls & Box', desc: "Heavy-duty two-ply flute rolls and sturdy boxes engineered for wrapping, cushioning, and transit protection.", image: P2},
  { id: 3, title: 'Coiled grass baskets ', desc: "Handwoven natural grass storage and table baskets accented with traditional dyed band patterns.", image: H1},
  { id: 4, title: 'Coiled grass baskets ', desc: "Artisanal coiled grass utility baskets crafted for home organization and eco-friendly decor.", image: H2},
  { id: 5, title: 'Block-priend textiles ', desc: "Hand-stamped cotton fabric sold by the metre or finished as table linen with natural dyes.", image: H3},
  { id: 6, title: 'Block-priend textiles ', desc: "Traditional woodblock-printed cotton textiles featuring crisp artisan motifs and breathable weave.", image: H4},
  { id: 7, title: 'Hammered brassware', desc: "Hand-beaten brass bowls, trays, and vessels finished with a warm, textured artisanal sheen.", image: H5},
  { id: 8, title: 'Hammered brassware', desc: "Export-grade hammered brass servingware and decor pieces crafted by skilled Indian metalworkers.", image: H6},
  { id: 9, title: 'Areca leaf plates ', desc: "Sturdy, compostable round and square plates heat-pressed from naturally fallen palm sheaths.", image: B1},
  { id: 10, title: 'Compostable Bag', desc: "Plant-based biodegradable carry and packaging bags designed to break down cleanly without plastic residue.", image: B2},
  { id: 11, title: 'Turmeric powder ', desc: "Vibrant, finely ground turmeric powder with lab-tested curcumin levels stated for every export lot.", image: S1},
  { id: 12, title: 'Garam masala powder ', desc: "Aromatic blended spice mix roasted and ground from whole Indian spices for authentic flavour.", image: S2},
  { id: 13, title: 'Red chilli powder ', desc: "Richly coloured red chilli powder available from mild to high-heat grades, matched to your sample.", image: S3},
  { id: 14, title: 'Onion', desc: "Fresh, firm red and white export-grade onions graded by bulb size, cured, and packed for sea transit.", image: S4},
  { id: 15, title: 'Onion powder', desc: "Dehydrated, finely milled onion powder offering concentrated savoury aroma and long shelf stability.", image: S5},
  { id: 16, title: 'Garlic powder', desc: "Pure dehydrated garlic powder ground from selected cloves for consistent flavour in food manufacturing.", image: S6},
  { id: 17, title: 'Cumin', desc: "Machine-cleaned, aromatic whole cumin seeds sourced from Gujarat growing belts with high oil content.", image: S7},
  { id: 19, title: 'Wheat', desc: "Clean, moisture-checked milling and food-grade wheat sourced directly from major Indian grain belts.", image: A1},
  { id: 20, title: 'Rice', desc: "Aromatic long-grain basmati and versatile non-basmati rice varieties, sortex-cleaned and graded.", image: A2},
  { id: 21, title: 'Groundnuts', desc: "Hand-picked Java and bold groundnut kernels selected for uniform count, low moisture, and crispness.", image: A4},
  { id: 22, title: 'Pearl Millet', desc: "Nutrient-rich, machine-cleaned pearl millet (bajra) grains packed to preserve freshness in bulk transit.", image: A5},
  { id: 23, title: 'Pulse', desc: "Cleaned, whole and split Indian pulses graded for uniform size, cooking quality, and export purity.", image: A6},
  { id: 24, title: 'Corn', desc: "Sun-dried yellow and white maize kernels machine-cleaned and moisture-checked for feed or food use.", image: A7},
  { id: 25, title: 'Chickpeas', desc: "Bold, uniform Kabuli and Desi chickpeas sorted for size, colour, and clean export specifications.", image: A3},
];

const Blog = ({onExplore}) => {

     const navigate = useNavigate();

  useSeo({
    title: "Blog | Ketharti Venture",
    description:
      "Trade insights, sourcing notes, packaging guides, and export updates from Ketharti Ventures Pvt. Ltd.",
    path: "/blog",
  });

    const filteredItems = "Everything"
      ? galleryItems
      : galleryItems.filter((item) => item.category );

      const handleExplore = onExplore || (() => navigate("/blog/detail"));


  return (
    <div>
      <PageHead
        standalone
        src={heroBlog}
        title="Blog"
        text="Trade insights, sourcing notes, and updates from our export desk."
      />

      <div className="px-6 md:px-20 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
    <div  className="w-full group">
      {/* Image */}
      <div className="overflow-hidden mb-5 rounded-2xl ">
        <img
          src={item.image}
          alt={item.title}
          onClick={handleExplore}
          className="
            w-full 
            h-56 sm:h-64 md:h-72 lg:h-80
            object-cover 
            cursor-pointer
            transition-transform duration-500
            group-hover:scale-105
          "
        />
      </div>

      {/* Content */}
      <div className="flex flex-col items-start gap-2.5 sm:gap-3">
        <h2
          onClick={handleExplore}
          className="
            text-lg sm:text-xl 
            font-medium 
            cursor-pointer 
            hover:text-[#c5a572] 
            transition-colors duration-300
            leading-snug
          "
        >
          {item.title}
        </h2>

        <p className="text-[#696969] text-sm sm:text-base leading-relaxed line-clamp-3">
          {item.desc}
        </p>

        <button
          onClick={handleExplore}
          className="
            text-[#c5a572] 
            text-sm sm:text-base 
            mt-1
            hover:underline 
            transition-all
          "
        >
          Read More →
        </button>
      </div>
    </div>
        ))}
      </div>
      
    </div>
  );
};

export default Blog;
