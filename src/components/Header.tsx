"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logoLinkRef = useRef<HTMLAnchorElement | null>(null);
  const logo1LayerRef = useRef<HTMLSpanElement | null>(null);
  const logo2LayerRef = useRef<HTMLSpanElement | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const headerTop = 40; // Header fixo
    const navHeightDesktop = 75;
    const navCenterDesktop = headerTop + navHeightDesktop / 2; // 77.5px
    const initialLogoTop = 280; // (200 + 80)
    const travel = initialLogoTop - navCenterDesktop; // distância de movimento até "encaixar" na nav

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const updateLogo = () => {
      const linkEl = logoLinkRef.current;
      if (!linkEl) return;

      // Só atualiza no desktop (a logo desktop fica hidden no mobile/iPad pro)
      if (window.innerWidth < 1024) return;

      const scrollY = window.scrollY;
      const desiredY = Math.max(navCenterDesktop, initialLogoTop - scrollY);

      // Atualiza posição via transform de forma síncrona (1:1 com scroll, sem delay)
      linkEl.style.transform = `translate3d(0, ${desiredY}px, 0) translateY(-50%)`;

      // 0 -> 1 conforme aproxima/encaixa na nav
      const rawProgress =
        travel === 0 ? 1 : (initialLogoTop - desiredY) / travel;
      const progress = clamp01(rawProgress);

      // Crossfade das duas imagens (evita hitch de troca de src)
      if (logo1LayerRef.current)
        logo1LayerRef.current.style.opacity = `${1 - progress}`;
      if (logo2LayerRef.current)
        logo2LayerRef.current.style.opacity = `${progress}`;
    };

    window.addEventListener("scroll", updateLogo, { passive: true });
    window.addEventListener("resize", updateLogo, { passive: true });

    // Inicializa posições sem "pulo"
    if (logoLinkRef.current) {
      logoLinkRef.current.style.top = "0px";
      logoLinkRef.current.style.transform = `translate3d(0, ${initialLogoTop}px, 0) translateY(-50%)`;
    }
    if (logo1LayerRef.current) logo1LayerRef.current.style.opacity = "1";
    if (logo2LayerRef.current) logo2LayerRef.current.style.opacity = "0";

    updateLogo();

    return () => {
      window.removeEventListener("scroll", updateLogo);
      window.removeEventListener("resize", updateLogo);
    };
  }, []);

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
          className="hidden lg:block header-desktop-logo absolute left-4 lg:left-[130px] cursor-pointer pointer-events-auto hover:opacity-80 transition-opacity"
          style={{ top: 0 }}
        >
          <span className="relative block w-[70.4px] h-[77px] lg:w-[85px] lg:h-[93px]">
            <span
              ref={logo1LayerRef}
              className="absolute inset-0"
              style={{ opacity: 1 }}
            >
              <Image
                src="/logo1.svg"
                alt="Guardize Logo"
                fill
                sizes="(min-width: 1024px) 85px, 70px"
                priority
                style={{ objectFit: "contain" }}
              />
            </span>
            <span
              ref={logo2LayerRef}
              className="absolute inset-0"
              style={{ opacity: 0 }}
              aria-hidden="true"
            >
              <Image
                src="/logo2.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 85px, 70px"
                priority
                style={{ objectFit: "contain" }}
              />
            </span>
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
          <div className="hidden lg:flex header-desktop-menu items-center gap-12">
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
