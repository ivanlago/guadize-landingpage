"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full h-auto pt-10 lg:pt-20"
      style={{
        background:
          "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
      }}
    >
      {/* Primeira seção: 2 colunas */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 py-8 md:py-12 px-4 lg:pl-[130px] lg:pr-[80px]">
        {/* Coluna 1 */}
        <div className="flex flex-col text-left max-w-[200px] md:max-w-[320px] lg:mr-6">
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

        {/* Coluna 2 */}
        <div className="flex flex-col text-left w-full md:w-auto">
          <Image
            src="/dispositivos.png"
            alt="Dispositivos"
            width={800}
            height={500}
            className="object-contain w-full md:w-auto"
          />
        </div>
      </div>
      <div
        className="flex w-full px-4 justify-center items-center gap-12 lg:gap-40 lg:text-md text-sm text-[#091213]"
        style={{
          height: "140px",
          borderTop: "1px solid rgba(0, 112, 225, 0.40)",
          borderBottom: "1px solid rgba(0, 112, 225, 0.40)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col"
        >
          <h2 className="font-termina font-bold">Mobile</h2>
          <p>Controle total na mão</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col"
        >
          <h2 className="font-termina font-bold">Desktop</h2>
          <p>Visão ampla e precisa</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col"
        >
          <h2 className="font-termina font-bold">Tablet</h2>
          <p>Flexível para a sua rotina</p>
        </motion.div>
      </div>
    </motion.section>
  );
}
