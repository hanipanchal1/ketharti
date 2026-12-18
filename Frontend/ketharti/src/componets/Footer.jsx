import React from "react";
import { Link } from "react-router-dom";

const productLinks = [
  "Packaging material",
  "Handicraft products",
  "Biodegradable products",
  "Spices and foods",
  "Agriculture products",
];

const companyLinks = [
  { label: "About us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact us", to: "/contact" },
];

const Footer = () => {
  return (
    <footer className="bg-[#060f24] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col leading-none">
                <span className="text-white text-lg font-semibold tracking-tight">
                  Ketharti
                </span>
              </div>
            </div>
            <p className="text-xs text-white/65 leading-relaxed mt-5 max-w-52.5">
              Exporters of Indian goods, from packing material to farm produce.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg text-white mb-4">Products</h3>
            <ul className="flex flex-col gap-3 text-xs text-white/75">
              {productLinks.map((item) => (
                <li key={item}>
                  <Link
                    to="/product"
                    className="hover:text-[#e5be67] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg text-white mb-4">Company</h3>
            <ul className="flex flex-col gap-3 text-xs text-white/75">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#e5be67] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg text-white mb-4">Reach us</h3>
            <div className="flex flex-col gap-3 text-xs text-white/75 leading-relaxed">
              <a
                href="mailto:export@example.com"
                className="hover:text-[#e5be67] transition-colors"
              >
                export@example.com
              </a>
              <a
                href="tel:+910000000000"
                className="hover:text-[#e5be67] transition-colors"
              >
                +91 00000 00000
              </a>
              <p className="text-white/70">
                Office 000, Sample Business Hub
                <br />
                Surat, Gujarat 395000
                <br />
                India
              </p>
            </div>
          </div>
        </div>

        <div className="py-4 overflow-hidden">
          <h2 className="font-serif text-[18vw] lg:text-[230px] leading-none text-center text-transparent [-webkit-text-stroke:1px_rgba(202,167,91,0.75)] transition-all duration-300 select-none">
            Ketharti
          </h2>
        </div>

        <div className="border-t border-white/10 pt-6 pb-2 text-xs text-white/60">
          <p>© 2026 Ketharti Venture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
