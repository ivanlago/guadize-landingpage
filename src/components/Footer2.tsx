"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <motion.section
      id="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full h-screen lg:h-[450px] bg-[#0070E1] flex pr-4 pl-4 lg:px-[130px] relative"
    >
      <div className="w-full flex flex-col lg:flex-row justify-start lg:justify-between lg:pt-18 pt-10 gap-20 lg:gap-0">
        {/* Coluna 1 */}
        <div className="flex flex-col text-left gap-4 lg:gap-8">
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

        {/* Coluna 2 */}
        <div className="flex flex-col text-left text-white">
          <h2 className="font-termina uppercase font-bold mb-3">DÚVIDAS?</h2>
          <p className="font-inter mb-3">Entre em contato conosco</p>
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
        <div className="absolute right-0 bottom-0 z-5">
          <Image
            src="/celular4.png"
            alt="Celular"
            width={300}
            height={600}
            className="object-contain h-[300px] md:h-[500px] lg:h-[550px] w-auto"
          />
        </div>
      </div>

      {/* Imagem Celular - Alinhada à direita inferior */}
      {/* <div className="absolute right-0 bottom-0 z-5">
        <Image
          src="/celular4.png"
          alt="Celular"
          width={300}
          height={600}
          className="object-contain h-[300px] md:h-[500px] lg:h-[550px] w-auto"
        />
      </div> */}
    </motion.section>
  );
}
