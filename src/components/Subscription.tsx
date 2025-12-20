"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Subscription() {
  const features = [
    {
      subtitle: "Plataforma de Gestão",
      text: "Tenha acesso imediato ao portal exclusivo da Guardize. Visualize filmagens em tempo real, recupere históricos e gerencie a segurança da sua empresa através de um painel web intuitivo.",
    },
    {
      subtitle: "Implementação Ágil",
      text: "Receba os equipamentos de última geração com instalação profissional inclusa. Nossa equipe técnica realiza a montagem e a calibração dos pontos cegos, deixando tudo pronto para rodar.",
    },
    {
      subtitle: "Assinatura Mensal",
      text: "Sem investimento pesado em equipamentos (CAPEX). Através de uma mensalidade única, você garante o uso do hardware, o acesso ao software e manutenção contínua.",
    },
  ];

  return (
    <motion.section
      id="assinatura"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="relative w-full h-screen md:h-[calc(100vh+100px)]"
    >
      {/* Div Superior */}
      <div
        className="relative flex items-center justify-center h-[120px] md:h-[150px]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0, 112, 225, 0.10) 0%, rgba(0, 112, 225, 0.00) 100%)",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="absolute font-termina font-normal text-[#0070E1] uppercase top-15 md:top-30"
          style={{ top: "80px md:120px" }}
        >
          COMO FUNCIONA
        </motion.p>
      </div>

              {/* Conteúdo Principal */}
              <div className="flex flex-col items-center pl-[130px] md:pl-[130px] pr-4 md:pr-8 pt-1 md:pt-4 pb-12 md:pb-[78px]">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-termina font-bold text-[#091213] text-center text-xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 uppercase max-w-4xl"
        >
          DO HARDWARE À NUVEM SIMPLIFICAMOS SUA PROTEÇÃO.
        </motion.h2>

        {/* Texto */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-inter text-[#091213] text-center text-xs sm:text-lg md:text-xl mb-12 md:mb-24 max-w-6xl"
        >
          Eliminamos o alto custo inicial. Você foca no seu negócio, nós
          cuidamos de todo o ecossistema de vigilância.
        </motion.p>

        {/* 3 Colunas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-6xl w-full">
          {features.map((feature, index) => (
            <motion.div
              key={feature.subtitle}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-start text-left"
            >
              <h3 className="font-termina font-bold text-[#091213] text-sm md:text-lg mb-3">
                {feature.subtitle}
              </h3>
              <p className="font-inter text-gray-500 text-sm md:text-base leading-relaxed">
                {feature.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Div Inferior */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-center md:pb-[100px]"
        style={{
          height: "150px",
          background:
            "linear-gradient(to bottom, rgba(0, 112, 225, 0.00) 0%, rgba(0, 112, 225, 0.10) 100%)",
        }}
      >
        <a
          href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-black group"
          style={{ marginTop: "20px" }}
        >
          <span className="transition-transform duration-300 group-hover:scale-105 inline-block">
            <Image
              src="/seta.svg"
              alt="Seta"
              width={24}
              height={24}
              className="group-hover-svg-blue transition-all duration-300"
            />
          </span>
          <span className="transition-all duration-300 group-hover:text-[#0070E1] group-hover:scale-105 inline-block">
            Simular Plano
          </span>
        </a>
      </div>
    </motion.section>
  );
}
