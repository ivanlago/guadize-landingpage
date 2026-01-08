"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeaderCopy() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAligned, setIsAligned] = useState(false);
  const logoLinkRef = useRef<HTMLAnchorElement | null>(null);
  const logo2Ref = useRef<HTMLSpanElement | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    // Logo1 no Hero está a 280px do topo (mt-58)
    // Logo2 no Header está fixo a 77.5px do topo (centro do nav)
    // Quando scroll = 280 - 77.5 = 202.5px, os logos se alinham
    const initialLogoTop = 280; // Posição inicial do logo1 no Hero
    const navCenter = 77.5; // Centro do nav (40px + 75px/2)
    const scrollThreshold = initialLogoTop - navCenter; // 202.5px

    const updateLogoVisibility = () => {
      // Só atualiza no desktop
      if (window.innerWidth < 1024) {
        if (logo2Ref.current) logo2Ref.current.style.opacity = "0";
        setIsAligned(false);
        return;
      }

      const scrollY = window.scrollY;
      const shouldAlign = scrollY >= scrollThreshold;

      // Logo2 começa invisível, fica visível quando alinhado
      if (logo2Ref.current) {
        logo2Ref.current.style.opacity = shouldAlign ? "1" : "0";
      }

      if (shouldAlign !== isAligned) {
        setIsAligned(shouldAlign);
      }
    };

    window.addEventListener("scroll", updateLogoVisibility, { passive: true });
    window.addEventListener("resize", updateLogoVisibility, { passive: true });

    // Inicializa - logo2 começa invisível
    if (logo2Ref.current) logo2Ref.current.style.opacity = "0";
    updateLogoVisibility();

    return () => {
      window.removeEventListener("scroll", updateLogoVisibility);
      window.removeEventListener("resize", updateLogoVisibility);
    };
  }, [isAligned]);

  const menuLinks = [
    { href: "#inteligencia", label: "INTELIGÊNCIA" },
    { href: "#about", label: "QUEM SOMOS" },
    { href: "#subscription", label: "ASSINATURA" },
    { href: "#footer", label: "CONTATO" },
  ];

  return (
    <>
      {/* Container fixo para a Logo - Isolado do fluxo do documento */}
      <div
        className="fixed top-0 left-0 w-full h-0 z-50 pointer-events-none"
        aria-hidden="true"
      >
        <Link
          href="/"
          ref={logoLinkRef}
          className="hidden lg:block header-desktop-logo absolute left-[130px] cursor-pointer pointer-events-auto hover:opacity-80 transition-opacity"
          style={{
            top: "77.5px",
            transform: "translateY(-50%)",
          }}
        >
          <span
            ref={logo2Ref}
            className="relative block w-[85px] h-[93px] transition-opacity duration-300"
            style={{ opacity: 0 }}
          >
            <Image
              src="/logo2.png"
              alt="Guardize Logo"
              fill
              sizes="(min-width: 1024px) 85px, 70px"
              priority
              style={{ objectFit: "contain" }}
            />
          </span>
        </Link>
      </div>

      <header
        className="fixed right-4 lg:left-1/2 lg:-translate-x-1/2 lg:right-auto z-50 px-0 header-container"
        style={{ top: "40px" }}
      >
        <nav
          className="flex items-center justify-center gap-12 relative lg:px-[60px] lg:py-7 p-0 w-[72px] lg:w-[839px] h-[72px] lg:h-[75px] header-nav"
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
          <div className="hidden lg:flex header-desktop-menu items-center gap-22">
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-termina font-normal text-sm text-black transition-all duration-300 relative group"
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
            className="lg:hidden header-mobile-button flex flex-col gap-1.5 justify-center items-center"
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
            className="lg:hidden header-mobile-dropdown fixed top-[152px] right-4 flex flex-col gap-4 z-50"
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
