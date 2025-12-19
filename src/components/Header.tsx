"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuLinks = [
    { href: "#inteligencia", label: "INTELIGÊNCIA" },
    { href: "#quem-somos", label: "QUEM SOMOS" },
    { href: "#assinatura", label: "ASSINATURA" },
    { href: "#contato", label: "CONTATO" },
  ];

  return (
    <header
      className="fixed right-4 md:left-1/2 md:-translate-x-1/2 md:right-auto z-50 px-0"
      style={{ top: "40px" }}
    >
      <nav
        className="flex items-center justify-center gap-12 relative md:px-[60px] md:py-7 p-0 w-20 md:w-[839px] h-20 md:h-[75px]"
        style={{
          borderRadius: "50px",
          border: "0.5px solid rgba(0, 0, 0, 0.05)",
          background: "rgba(0, 112, 225, 0.01)",
          boxShadow: "0 4px 4px 0 rgba(0, 0, 0, 0.25)",
        }}
      >
        {/* Menu Desktop - Visível apenas em telas maiores */}
        <div className="hidden md:flex items-center gap-12">
          {menuLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-termina font-normal text-black transition-all duration-300 relative group"
            >
              <span className="relative inline-block group-hover:text-[#0070E1] transition-all duration-300">
                {link.label}
                <span
                  className="absolute left-0 w-0 h-0.5 bg-[#0070E1] transition-all duration-300 group-hover:w-full"
                  style={{ bottom: "-2px" }}
                ></span>
              </span>
            </Link>
          ))}
        </div>

        {/* Botão Hambúrguer - Visível apenas em telas menores */}
        <button
          type="button"
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 justify-center items-center"
          aria-label="Toggle menu"
          style={{
            width: "60px",
            height: "60px",
          }}
        >
          <span
            className={`block h-0.5 bg-black transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
            style={{ width: "24px" }}
          />
          <span
            className={`block h-0.5 bg-black transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
            style={{ width: "24px" }}
          />
          <span
            className={`block h-0.5 bg-black transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
            style={{ width: "24px" }}
          />
        </button>

        {/* Menu Mobile Dropdown */}
        {isMenuOpen && (
          <div
            className="md:hidden absolute top-full right-0 mt-2 flex flex-col gap-4"
            style={{
              width: "250px",
              minWidth: "250px",
              borderRadius: "20px",
              border: "0.5px solid rgba(0, 0, 0, 0.05)",
              background:
                "linear-gradient(0deg, rgba(0, 112, 225, 0.10) 0%, rgba(255, 255, 255, 0.00) 114.31%)",
              padding: "20px",
            }}
          >
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-termina font-normal text-black transition-all duration-300 relative group text-center py-2"
              >
                <span className="relative inline-block group-hover:text-[#0070E1] transition-all duration-300">
                  {link.label}
                  <span
                    className="absolute left-0 w-0 h-0.5 bg-[#0070E1] transition-all duration-300 group-hover:w-full"
                    style={{ bottom: "-2px" }}
                  ></span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
