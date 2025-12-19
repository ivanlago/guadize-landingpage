"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  const plans = [
    {
      subtitle: "Mobile",
      text: "Controle total na mão",
    },
    {
      subtitle: "Desktop",
      text: "Visão ampla e precisa",
    },
    {
      subtitle: "Tablet",
      text: "Flexível para a sua rotina",
    },
  ];

  return (
    <motion.section
      id="quem-somos"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="relative w-full"
      style={{
        height: "calc(100vh + 230px)",
        background:
          "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        className="absolute left-4 md:left-[130px] cursor-pointer inline-block"
        style={{ top: "40px", zIndex: 10 }}
      >
        <Image
          src="/logo2.png"
          alt="Guardize Logo"
          width={85}
          height={93}
          priority
        />
      </Link>

      {/* Conteúdo Principal */}
      <div className="relative flex flex-col md:flex-row items-start justify-between pl-4 md:pl-[130px] pr-4 md:pr-[60px]">
        {/* Título e Texto */}
        <div className="flex flex-col w-full md:w-auto mt-[180px] max-w-[200px] md:max-w-[320px]">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-termina font-bold text-[#091213] text-3xl sm:text-3xl md:text-4xl lg:text-5xl mb-4"
          >
            Tecnologia de ponta simplificada para sua segurança
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-inter text-[#091213] text-base sm:text-sm md:text-xl leading-relaxed"
          >
            Somos especialistas em unir inteligência artificial e vigilância.
            Nossa missão é transformar dados complexos em proteção ativa,
            entregando uma plataforma robusta, porém simples de operar
          </motion.p>
        </div>

        {/* Imagem */}
        <div className="w-full md:w-auto mt-8 md:mt-[180px] md:mr-[100px]">
          <Image
            src="/aparelhos.png"
            alt="Dispositivos"
            width={800}
            height={500}
            className="object-contain w-full md:w-auto"
          />
        </div>
      </div>

      {/* Div Inferior */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-12 md:gap-40 px-4 md:px-8"
        style={{
          height: "140px",
          borderTop: "1px solid rgba(0, 112, 225, 0.40)",
          borderBottom: "1px solid rgba(0, 112, 225, 0.40)",
        }}
      >
        {plans.map((plan, index) => (
          <motion.div
            key={plan.subtitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col items-start text-left"
          >
            <h3 className="font-termina font-bold text-[#091213] text-sm md:text-md mb-2">
              {plan.subtitle}
            </h3>
            <p className="font-inter text-[#091213] text-xs md:text-sm">
              {plan.text}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
