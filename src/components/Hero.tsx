"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SplineCam from "./SplineCam";

export default function Hero() {
  const logo1Ref = useRef<HTMLSpanElement | null>(null);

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
        if (logo1Ref.current) logo1Ref.current.style.opacity = "1";
        return;
      }

      const scrollY = window.scrollY;
      const shouldAlign = scrollY >= scrollThreshold;

      // Logo1 começa visível, fica invisível quando alinhado
      if (logo1Ref.current) {
        logo1Ref.current.style.opacity = shouldAlign ? "0" : "1";
      }
    };

    window.addEventListener("scroll", updateLogoVisibility, { passive: true });
    window.addEventListener("resize", updateLogoVisibility, { passive: true });

    // Inicializa - logo1 começa visível
    if (logo1Ref.current) logo1Ref.current.style.opacity = "1";
    updateLogoVisibility();

    return () => {
      window.removeEventListener("scroll", updateLogoVisibility);
      window.removeEventListener("resize", updateLogoVisibility);
    };
  }, []);
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-start w-full lg:h-auto lg:min-h-screen px-4 lg:px-[130px] relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
      }}
    >
      {/* Logo - Visível em mobile e tablets */}
      <Link
        href="/"
        className="hero-mobile-logo lg:hidden cursor-pointer z-50 mt-33 mb-8"
      >
        <Image
          src="/logo1.svg"
          alt="Guardize Logo"
          width={85}
          height={93}
          priority
          className="w-[70.4px] h-auto"
        />
      </Link>

      <Link
        href="/"
        className="hidden lg:block absolute left-[130px] mt-58 cursor-pointer pointer-events-auto hover:opacity-80 transition-opacity z-10"
      >
        <span
          ref={logo1Ref}
          className="relative block w-[85px] h-[93px] transition-opacity duration-300"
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
      </Link>

      {/* Título 1 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight lg:mt-85 relative z-10"
        style={{
          color: "#091213",
        }}
      >
        Segurança 24h
      </motion.h1>

      {/* Título 2 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight relative z-10"
        style={{
          color: "#091213",
        }}
      >
        com a precisão do
      </motion.h1>

      {/* Título 3 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6"
        style={{
          color: "#091213",
        }}
      >
        reconhecimento facial.
      </motion.h1>

      {/* Texto */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-inter text-left text-base sm:text-lg md:text-xl lg:text-2xl mb-6 relative z-10"
        style={{
          color: "#737373",
        }}
      >
        Identifica, monitora e alerta sua equipe.
      </motion.p>

      {/* Botão Simular Plano */}
      <a
        href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-sm md:text-base group mb-30 lg:mb-85 relative z-20"
        style={{
          color: "#091213",
          position: "relative",
          zIndex: 20,
        }}
      >
        <span className="transition-transform duration-300 group-hover:scale-105 inline-block">
          <Image
            src="/seta.svg"
            alt="Seta"
            width={24}
            height={24}
            className="w-5 h-5 md:w-6 md:h-6 transition-all duration-300 group-hover-svg-blue"
          />
        </span>
        <span className="transition-all duration-300 group-hover:text-[#0070E1] group-hover:scale-105 inline-block">
          Simular Plano
        </span>
      </a>

      {/* Spline Camera - Posicionado na parte inferior direita - Apenas desktop */}
      {/* <SplineCamera /> */}
      <SplineCam />
    </motion.section>
  );
}
