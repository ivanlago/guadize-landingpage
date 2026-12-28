"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SplineCam from "./SplineCam";

export default function Hero() {
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="hero flex w-full flex-col items-start relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
      }}
    >
      {/* Logo - Visível em mobile e tablets */}
      <Link
        href="/"
        className="hero-mobile-logo relative z-10 cursor-pointer"
      >
        <Image
          src="/logo1.svg"
          alt="Guardize Logo"
          width={85}
          height={93}
          priority
          className="block w-full h-auto"
        />
      </Link>

      <Link
        href="/"
        className="hero-desktop-logo relative z-10 cursor-pointer hover:opacity-80 transition-opacity"
      >
        <span
          className="relative block aspect-[85/93] transition-opacity duration-300"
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
        className="hero-title font-termina font-bold text-left leading-tight relative z-10"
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
        className="hero-title font-termina font-bold text-left leading-tight relative z-10"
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
        className="hero-title font-termina font-bold text-left leading-tight relative z-10"
        style={{
          color: "#091213",
        }}
      >
        reconhecimento{" "}
        <br />
        facial.
      </motion.h1>

      {/* Texto */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-inter text-left text-base sm:text-lg md:text-xl lg:text-2xl hero-description relative z-10"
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
        className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-sm md:text-base group min-h-11 relative z-20"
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
      <SplineCam />
    </motion.section>
  );
}
