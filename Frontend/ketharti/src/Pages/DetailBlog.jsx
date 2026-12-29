import { Link, useParams } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import heroDetailBlog from "../assets/hero-detail-blog.jpg";
import { useSeo } from "../hooks/useSeo.js";
import pro3 from "../assets/hero-about.jpg";

const pro2 = "/img/chilli.jpg";
const pro1 = "/img/compostable.jpg";

const articles = [
  {
    id: 1,
    slug: "india-vs-the-rest-biodegradable-packaging-2026",
    category: "Packaging & Sustainability",
    title:
      "India vs. The Rest: Why Global Buyers Are Switching to Indian Biodegradable Packaging in 2026",
    excerpt:
      "biodegradable packaging exporter India, areca leaf plates wholesale, sustainable export packaging.",
    image: pro1,
    sections: [
      {
        heading: "Why it trends:",
        paragraphs: [
          "Plastic bans across the EU, UK, Middle East, and US make sustainable packaging one of the most searched and shared B2B topics on LinkedIn right now.",
        ],
      },
      {
        heading: "What to cover:",
        points: [
          "The shift away from single-use plastics in global retail & foodservice.",
          "Real comparison: Areca leaf plates, jute sacks, corrugated rolls, and compostable bags (cost, shelf life, sea-freight durability).",
          "What compliance documents buyers actually ask for (food-grade safety, biodegradability standards).",
          "CTA: Link straight to your Biodegradable & Packaging product lines."
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "first-time-importer-checklist-spices-agro-india",
    category: "Export Guide",
    title:
      "The Complete First-Time Importer’s Checklist: Sourcing Spices & Agro Products from India Without Getting Burned",
    excerpt:
      "A practical 5-step checklist covering sample sign-off, quality testing, shipping terms, pre-loading inspection, and export paperwork.",
    image: pro2,
    sections: [
      {
        heading: "Why it trends:",
        paragraphs: [
          "Checklists get bookmarked and forwarded in WhatsApp/LinkedIn trade groups. It also builds immediate trust with international buyers who fear quality mismatches.",
        ],
      },
      {
        heading: "What to cover:",
        points: [
          "5-step reality check: Sample → Lab/Curcumin & Moisture Testing → Written Terms → Pre-loading Inspection → Documents.",
          "Red flags to avoid when dealing with unverified brokers.",
          "Quick glossary of FOB vs. CFR vs. CIF explained in plain English.",
          "Downloadable/scannable checklist box inside the article.",
          "CTA: Link to Certificates page + Request a quote.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "5-export-documents-customs-clearance",
    category: "Logistics & Compliance",
    title:
      "5 Export Documents That Decide Whether Your Container Clears Customs in 24 Hours (or Gets Stuck for Weeks)",
    excerpt:
      "Plain-English breakdown of the five essential export documents required to avoid port delays and demurrage fees.",
    image: pro3,
    sections: [
      {
        heading: "Why it trends:",
        paragraphs: [
          "Demurrage fees hurt every importer. Clear, no-jargon breakdowns of paperwork perform exceptionally well in B2B search and LinkedIn carousels.",
        ],
      },
      {
        heading: "What to cover:",
        points: [
          "Plain-English purpose of: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, and Phytosanitary Certificate.",
          "Most common mistakes (HS code mismatch, weight discrepancy, missing origin attestation).",
          "Quick visual table: Document | Who issues it | Required for which products.",
          "CTA: Link to Contact our export desk."
        ],
      },
    ],
  },
];

const DetailBlog = () => {
  const { slug } = useParams();
  const article =
    articles.find((item) => item.slug === slug) ||
    articles.find((item) => String(item.id) === slug) ||
    articles[0];
  const related = articles.filter((item) => item.slug !== article.slug);

  useSeo({
    title: `${article.title} | Ketharti Venture`,
    description: article.excerpt,
    path: `/blog/detail/${article.slug}`,
  });

  return (
    <div>
      <PageHead
        standalone
        src={heroDetailBlog}
        title={article.category}
      />

      <article className="max-w-4xl mx-auto px-6 md:px-10 py-14 sm:py-20">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#a88232] hover:text-[#04123d] transition-colors mb-8"
        >
          ← Back to all articles
        </Link>

        <div className="rounded-3xl overflow-hidden mb-10 bg-gray-100 aspect-video">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#04123d] leading-tight mb-5">
          {article.title}
        </h2>

        <div className="flex flex-col gap-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#04123d] mb-4">
                {section.heading}
              </h3>
              {section.paragraphs?.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[#4a5568] text-sm sm:text-base leading-relaxed mb-3"
                >
                  {para}
                </p>
              ))}
              {section.points && (
                <ul className="flex flex-col gap-3 mt-2">
                  {section.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[#4a5568] text-sm sm:text-base leading-relaxed"
                    >
                      <span className="mt-2 w-2 h-2 rounded-full bg-[#c89d42] shrink-0" />
                      <span>{point}</span>
                    </li>
                    
                  ))}
                </ul>
                
              )}
            </section>
          ))}
          <p className="text-base sm:text-lg text-[#c9983f] leading-relaxed mb-10 pb-8 border-b border-gray-200">
            SEO keywords: {article.excerpt}
          </p>
        </div>

        <div className="mt-14 p-8 rounded-3xl bg-[#04123d] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl mb-1">
              Need a quotation or sample?
            </h3>
            <p className="text-sm text-white/75">
              Talk directly to our export desk for product specs and shipping terms.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 px-7 py-3 rounded-full text-sm font-semibold text-[#000b28] bg-linear-to-r from-[#ecca74] to-[#c9983f] hover:brightness-105 transition text-center"
          >
            Request a quote
          </Link>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#f4f3ef] px-6 md:px-20 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-serif text-3xl text-[#04123d] mb-8">
            More from our journal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blog/detail/${item.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#a88232]">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-xl text-[#04123d] group-hover:text-[#a88232] transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-sm text-[#c5a572] mt-2">
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DetailBlog;
