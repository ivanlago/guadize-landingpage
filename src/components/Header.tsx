"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoPosition, setLogoPosition] = useState<{
    top: number;
    position: "absolute" | "fixed";
  }>({ top: 200, position: "absolute" });
  const [hasScrolled, setHasScrolled] = useState(false);
  const logoRef = useRef<HTMLAnchorElement>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const headerTop = 40; // Posição fixa do Header
      const navHeight = 75; // Altura da Nav em desktop
      const navCenter = headerTop + navHeight / 2; // Centro vertical da Nav (77.5px)
      const minLogoTop = 200; // Distância mínima da logo ao topo (offsetTop inicial)

      // Detecta movimento de scroll baseado no offsetTop inicial da logo
      // Como a logo começa a 200px do topo (minLogoTop), usamos esse valor como referência
      if (scrollY > minLogoTop) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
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
        ref={logoRef}
        href="/"
        className="hidden md:block left-4 md:left-[130px] cursor-pointer z-50"
        style={{
          position: logoPosition.position,
          top: `${logoPosition.top}px`,
          transform: "translateY(-50%)",
        }}
      >
        <Image
          src={!hasScrolled ? "/logo1.svg" : "/logo2.png"}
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
        </nav>

        {/* Menu Mobile Dropdown - Fora do nav para backdrop-filter funcionar */}
        {isMenuOpen && (
          <div
            className="md:hidden fixed top-[152px] right-4 flex flex-col gap-4 z-50"
            style={{
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              background: "rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
              width: "250px",
              minWidth: "250px",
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
      </header>
    </>
  );
}
