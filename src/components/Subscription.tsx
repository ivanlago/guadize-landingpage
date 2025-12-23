"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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
      id="subscription"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full h-auto"
    >
      {/* Div com "COMO FUNCIONA" */}
      <div
        className="w-full lg:h-[160px] h-[100px] flex justify-center"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0, 112, 225, 0.10) 0%, rgba(0, 112, 225, 0.00) 100%)",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-termina font-normal text-[#0070E1] uppercase lg:mt-30 mt-10"
        >
          COMO FUNCIONA
        </motion.p>
      </div>
      <div className="px-18">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-termina font-bold text-[#091213] text-center text-md lg:text-3xl mb-6 w-full lg:w-3xl mx-auto"
        >
          DO HARDWARE À NUVEM SIMPLIFICAMOS SUA PROTEÇÃO.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-inter text-[#091213] text-center text-xs sm:text-lg md:text-xl mb-12 md:mb-24 max-w-6xl mx-auto px-4 md:px-8"
        >
          Eliminamos o alto custo inicial. Você foca no seu negócio, nós
          cuidamos de todo o ecossistema de vigilância.
        </motion.p>
      </div>
      {/* 3 Colunas */}
      <div className="w-full flex flex-col lg:flex-row justify-between gap-12 pb-12 px-18 lg:px-[130px]">
        {features.map((feature, index) => (
          <motion.div
            key={feature.subtitle}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="flex flex-col text-left w-full lg:w-auto lg:flex-1"
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.1 }}
              className="font-termina font-bold text-[#091213] text-sm lg:text-lg mb-3"
            >
              {feature.subtitle}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
              className="font-inter text-gray-500 text-sm lg:text-base leading-relaxed"
            >
              {feature.text}
            </motion.p>
          </motion.div>
        ))}
      </div>
      <div
        className="w-full h-[130px] flex justify-center pb-15"
        style={{
          background:
            "linear-gradient(to top, rgba(0, 112, 225, 0.10) 0%, rgba(0, 112, 225, 0.00) 100%)",
        }}
      >
        <a
          href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-instrument-sans cursor-pointer transition-all duration-300 text-sm md:text-base group mb-8"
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
      </div>
    </motion.section>
  );
}
