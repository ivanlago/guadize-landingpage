"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoPosition, setLogoPosition] = useState<{
    top: number;
    position: "absolute" | "fixed";
  }>({ top: 200, position: "absolute" });
  const [isOverHero, setIsOverHero] = useState(true);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const headerTop = 40; // Posição fixa do Header
      const navHeight = 75; // Altura da Nav em desktop
      const navCenter = headerTop + navHeight / 2; // Centro vertical da Nav (77.5px)
      const minLogoTop = 200; // Distância mínima da logo ao topo

      // Verifica se estamos sobre a section Hero
      const heroSection = document.getElementById("hero");
      if (heroSection) {
        const heroRect = heroSection.getBoundingClientRect();
        const heroBottom = heroRect.bottom;
        // Se a parte inferior da Hero está abaixo do topo da página, estamos sobre ela
        setIsOverHero(heroBottom > 0);
      }

      // Posição da logo em relação ao viewport quando ela está em absolute
      const logoViewportTop = minLogoTop - scrollY;

      // Se a logo "subiu" até o centro da Nav, muda para fixed e alinha
      if (logoViewportTop <= navCenter) {
        setLogoPosition({ top: navCenter, position: "fixed" });
      } else {
        // Mantém como absolute a 200px do topo do documento
        setLogoPosition({ top: minLogoTop, position: "absolute" });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Chama uma vez para definir o valor inicial

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuLinks = [
    { href: "#inteligencia", label: "INTELIGÊNCIA" },
    { href: "#quem-somos", label: "QUEM SOMOS" },
    { href: "#assinatura", label: "ASSINATURA" },
    { href: "#contato", label: "CONTATO" },
  ];

  return (
    <>
      {/* Logo - Posicionada à esquerda, 130px da margem */}
      <Link
        href="/"
        className="left-4 md:left-[130px] cursor-pointer z-50"
        style={{
          position: logoPosition.position,
          top: `${logoPosition.top}px`,
          transform: "translateY(-50%)",
        }}
      >
        <Image
          src={isOverHero ? "/logo1.svg" : "/logo2.png"}
          alt="Guardize Logo"
          width={85}
          height={93}
          priority
          className="w-[70.4px] h-auto md:w-[85px]"
        />
      </Link>

      <header
        className="fixed right-4 md:left-1/2 md:-translate-x-1/2 md:right-auto z-50 px-0"
        style={{ top: "40px" }}
      >
        <nav
          className="flex items-center justify-center gap-12 relative md:px-[60px] md:py-7 p-0 w-[72px] md:w-[839px] h-[72px] md:h-[75px]"
          style={{
            borderRadius: "50px",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            background: "rgba(255, 255, 255, 0.25)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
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
    </>
  );
}
