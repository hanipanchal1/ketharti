import { useNavigate } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import heroBlog from "../assets/hero-blog.jpg";
import { useSeo } from "../hooks/useSeo.js";
import pro3 from "../assets/hero-about.jpg";

const pro2 = "/img/chilli.jpg";
const pro1 = "/img/compostable.jpg";

const blog = [
  {
    id: 1,
    slug: "india-vs-the-rest-biodegradable-packaging-2026",
    image: pro1,
    category: "Packaging & Sustainability",
    desc: "India vs. The Rest: Why Global Buyers Are Switching to Indian Biodegradable Packaging in 2026",
  },
  {
    id: 2,
    slug: "first-time-importer-checklist-spices-agro-india",
    image: pro2,
    category: "Export Guide",
    desc: "The Complete First-Time Importer’s Checklist: Sourcing Spices & Agro Products from India Without Getting Burned",
  },
  {
    id: 3,
    slug: "5-export-documents-customs-clearance",
    image: pro3,
    category: "Logistics & Compliance",
    desc: "5 Export Documents That Decide Whether Your Container Clears Customs in 24 Hours (or Gets Stuck for Weeks)",
  },
];

const Blog = () => {
  const navigate = useNavigate();

  useSeo({
    title: "Blog | Ketharti Venture",
    description:
      "Trade insights, sourcing notes, packaging guides, and export updates from Ketharti Ventures Pvt. Ltd.",
    path: "/blog",
  });

  const openArticle = (slug) => {
    navigate(`/blog/detail/${slug}`);
  };

  return (
    <div>
      <PageHead
        standalone
        src={heroBlog}
        title="Blog"
        text="Trade insights, sourcing notes, and updates from our export desk."
      />

      <div className="px-6 md:px-20 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blog.map((item) => (
          <div key={item.id} className="w-full group">
            <div className="overflow-hidden mb-5 rounded-2xl">
              <img
                src={item.image}
                alt={item.desc}
                onClick={() => openArticle(item.slug)}
                className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col items-start gap-2.5 sm:gap-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#a88232]">
                {item.category}
              </span>
              <p className="text-[#4a5568] text-sm sm:text-base leading-relaxed line-clamp-3">
                {item.desc}
              </p>

              <button
                type="button"
                onClick={() => openArticle(item.slug)}
                className="text-[#c5a572] text-sm sm:text-base mt-1 hover:underline transition-all cursor-pointer"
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
