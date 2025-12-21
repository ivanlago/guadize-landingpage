"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col items-start w-full lg:h-screen px-4 lg:px-[130px]"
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

      {/* Título 1 */}
      <h1
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight lg:mt-68"
        style={{
          color: "#091213",
        }}
      >
        Segurança 24h
      </h1>

      {/* Título 2 */}
      <h1
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
        style={{
          color: "#091213",
        }}
      >
        com a precisão do
      </h1>

      {/* Título 3 */}
      <h1
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6"
        style={{
          color: "#091213",
        }}
      >
        reconhecimento facial.
      </h1>

      {/* Texto */}
      <p
        id="inteligencia"
        className="font-inter text-left text-base sm:text-lg md:text-xl lg:text-2xl mb-6"
        style={{
          color: "#737373",
        }}
      >
        Identifica, monitora e alerta sua equipe.
      </p>

      {/* Botão Simular Plano */}
      <a
        href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-sm md:text-base group mb-12 lg:mb-4"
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
    </section>
  );
}
