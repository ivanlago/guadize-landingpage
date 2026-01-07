"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export default function Hero() {
  const splineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const applyStyles = () => {
      if (splineRef.current) {
        // Aplica margin e padding 0 a todos os elementos dentro do Spline
        const allElements = splineRef.current.querySelectorAll("*");
        allElements.forEach((el) => {
          const htmlEl = el as HTMLElement;
          htmlEl.style.setProperty("margin", "0", "important");
          htmlEl.style.setProperty("padding", "0", "important");
          htmlEl.style.setProperty("margin-top", "0", "important");
          htmlEl.style.setProperty("margin-bottom", "0", "important");
          htmlEl.style.setProperty("margin-left", "0", "important");
          htmlEl.style.setProperty("margin-right", "0", "important");
          htmlEl.style.setProperty("padding-top", "0", "important");
          htmlEl.style.setProperty("padding-bottom", "0", "important");
          htmlEl.style.setProperty("padding-left", "0", "important");
          htmlEl.style.setProperty("padding-right", "0", "important");
        });
      }
    };

    // Aplica imediatamente
    applyStyles();

    // Aplica novamente após um delay para garantir que o Spline renderizou
    const timeout = setTimeout(applyStyles, 100);
    const timeout2 = setTimeout(applyStyles, 500);
    const timeout3 = setTimeout(applyStyles, 1000);

    // Usa MutationObserver para aplicar quando novos elementos forem adicionados
    const observer = new MutationObserver(applyStyles);
    if (splineRef.current) {
      observer.observe(splineRef.current, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      clearTimeout(timeout);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
      observer.disconnect();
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

      {/* Título 1 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight lg:mt-68"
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
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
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
        id="inteligencia"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-inter text-left text-base sm:text-lg md:text-xl lg:text-2xl mb-6"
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
        className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-sm md:text-base group mb-30 lg:mb-90"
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

      {/* Spline - Posicionado na parte inferior direita - Apenas desktop */}
      <div
        ref={splineRef}
        className="hidden lg:block absolute right-[-600px] z-10 p-0 m-0 hero-spline-wrapper"
        style={{
          pointerEvents: "auto",
          opacity: 1,
          visibility: "visible",
          width: "auto",
          height: "auto",
          // maxWidth: "800px",
          // maxHeight: "1200px",
          top: "80px",
          transform: "translateY(0)",
          padding: "0",
          margin: "0",
          overflow: "hidden",
        }}
      >
        <Spline
          scene="https://prod.spline.design/m8hx55zx0jNeTzz9/scene.splinecode"
          style={{
            width: "1400px",
            height: "1400px",
            margin: "0",
            padding: "0",
            // display: "block",
            // backgroundColor: "red",
          }}
        />
      </div>

      {/* Spline - Mobile */}
      {/* <div className="lg:hidden">
        <Spline scene="https://prod.spline.design/m8hx55zx0jNeTzz9/scene.splinecode" />
      </div> */}
    </motion.section>
  );
}
