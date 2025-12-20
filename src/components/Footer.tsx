"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      id="contato"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full relative h-auto md:h-[500px]"
      style={{
        backgroundColor: "#0070E1",
        overflow: "visible",
        paddingTop: "62px",
        paddingBottom: "40px",
      }}
    >
      <div className="flex flex-col md:flex-row items-start justify-between gap-24 md:gap-12 h-full relative px-4 md:px-0 md:pr-[400px]">
        {/* Primeira Coluna */}
        <div className="flex flex-col items-start gap-8 w-full md:w-auto md:!ml-[130px]">
          <Link href="/">
            <Image
              src="/logo3.svg"
              alt="Logo Guardize"
              width={120}
              height={60}
              className="mb-2"
            />
          </Link>
          <p className="text-white text-lg uppercase font-inter">POWERED BY</p>
          <a
            href="https://www.devialize.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            <Image
              src="/devialize.svg"
              alt="Devialize Logo"
              width={200}
              height={80}
            />
          </a>
        </div>

        {/* Segunda Coluna - Centralizada */}
        <div
          className="flex flex-col items-start gap-1 text-white w-full md:w-auto md:absolute md:left-1/2 md:-translate-x-1/2 mb-[300px] md:mb-0 z-20"
          style={{ maxWidth: "300px" }}
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-termina font-bold text-lg md:text-xl uppercase mb-3"
          >
            DÚVIDAS?
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-inter text-sm md:text-base mb-3"
          >
            Entre em contato conosco
          </motion.p>
          <a
            href="https://wa.me/5511936184301"
            target="_blank"
            rel="noopener noreferrer"
            className="font-inter text-sm md:text-base hover:opacity-80 transition-opacity"
          >
            (11) 93618-4301
          </a>
          <a
            href="mailto:hello@devialize.com"
            className="font-inter text-sm md:text-base hover:opacity-80 transition-opacity"
          >
            hello@devialize.com
          </a>
          <div className="flex items-center gap-4 mt-2">
            <a
              href="https://x.com/devialize"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/x-logo.svg"
                alt="X (Twitter)"
                width={24}
                height={24}
              />
            </a>
            <a
              href="https://instagram.com/devializebr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/instagram.svg"
                alt="Instagram"
                width={24}
                height={24}
              />
            </a>
            <a
              href="https://linkedin.com/company/devialize"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/linkedin.svg"
                alt="LinkedIn"
                width={24}
                height={24}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Imagem Celular - Fora do flex para não interferir */}
      <div
        className="absolute"
        style={{
          right: "0",
          bottom: "0",
          zIndex: 5,
        }}
      >
        <Image
          src="/celular4.png"
          alt="Celular"
          width={300}
          height={600}
          className="object-contain h-[300px] md:h-[550px] w-auto"
        />
      </div>
    </motion.footer>
  );
}
