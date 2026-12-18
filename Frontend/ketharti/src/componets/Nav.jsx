import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/", end: true },
  { label: "Products", to: "/product" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact us", to: "/contact" },
  { label: "Creatificate", to: "/creatificate" },
];

const Nav = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full px-6 md:px-16 pt-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-3 py-2 pl-5 rounded-full bg-[#0f1d2e]/20 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.28)]">

        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer select-none"
        >
          <div className="flex flex-col leading-none">
            <span className="text-white text-lg font-semibold tracking-tight">
              Ketharti
            </span>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-2 lg:gap-4">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-sm font-normal tracking-wide transition-all duration-200 border ${
                    isActive
                      ? "bg-[#e5be67]/15 text-white border-[#e5be67]/60 shadow-inner"
                      : "text-white/80 border-transparent hover:text-white hover:bg-[#e5be67]/10 hover:border-[#e5be67]/60"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          onClick={() => navigate("/contact")}
          className="px-5 py-2.5 rounded-full text-sm font-medium text-[#141a24] bg-linear-to-r from-[#f2cf75] to-[#d4a64a] hover:brightness-105 transition cursor-pointer shrink-0"
        >
          Request a quote
        </button>
      </nav>
    </header>
  );
};

export default Nav;