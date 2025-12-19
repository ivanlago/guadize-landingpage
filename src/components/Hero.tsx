"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative flex flex-col items-start pt-33 pb-15 px-4 md:pl-[130px] md:pr-[60px] w-full h-[calc(100vh-160px)] md:h-[calc(100vh)] md:min-h-screen"
      style={{
        background:
          "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
      }}
    >
      {/* Logo - Visível apenas em mobile */}
      <Link
        href="/"
        className="md:hidden absolute left-4 cursor-pointer z-50"
        style={{
          top: "200px",
          transform: "translateY(-50%)",
        }}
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
      {/* Título */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mt-33"
        style={{
          color: "#091213",
          maxWidth: "100%",
        }}
      >
        Segurança 24h
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
        style={{
          color: "#091213",
          maxWidth: "100%",
        }}
      >
        com a precisão do
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="font-termina font-bold text-left mb-2 md:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
        style={{
          color: "#091213",
          maxWidth: "100%",
        }}
      >
        reconhecimento facial.
      </motion.h1>

      {/* Texto */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-inter text-left mb-6 md:mb-8 text-[#737373] text-base sm:text-lg md:text-xl lg:text-2xl mt-4 md:mt-0"
      >
        Identifica, monitora e alerta sua equipe.
      </motion.p>

      {/* Botão Simular Plano */}
      <a
        href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-sm md:text-base group"
        style={{
          color: "#091213",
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
    </motion.section>
  );
}
