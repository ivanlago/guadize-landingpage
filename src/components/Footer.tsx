"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1025);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <motion.section
      id="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`w-full ${
        isDesktop ? "" : "h-screen"
      } bg-[#0070E1] flex pl-4 lg:pl-[130px] relative overflow-visible mb-0 pb-0`}
      style={
        isDesktop
          ? {}
          : {
              height: "100vh",
              minHeight: "100vh",
            }
      }
    >
      <div
        id="footer-content"
        className="footer-content-container w-full flex flex-col justify-start lg:pt-18 pt-10 gap-15 lg:gap-80"
      >
        {/* Coluna 1 */}
        <div className="flex flex-col text-left gap-4 lg:gap-8">
          <Link href="/">
            <Image
              src="/logo3.svg"
              alt="Logo Guardize"
              width={120}
              height={60}
              className="mb-2 hover:opacity-80 transition-opacity"
            />
          </Link>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white text-lg uppercase font-inter"
          >
            POWERED BY
          </motion.p>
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-termina uppercase font-bold mb-3"
          >
            DÚVIDAS?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-inter mb-3"
          >
            Entre em contato conosco
          </motion.p>
          <a
            href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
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

      {/* Coluna 3 - Imagem posicionada absolutamente fora do flex container */}
      <div
        className="absolute footer-celular-container z-5"
        style={{
          right: 0,
          bottom: 0,
        }}
      >
        <a
          href="https://api.whatsapp.com/send/?phone=5511936184301&text=Quero%20saber%20mais%20sobre%20monitoramento%20inteligente%20com%20o%20Guardize%21"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition-opacity block"
        >
          <Image
            src="/celular4.png"
            alt="Celular"
            width={300}
            height={600}
            className="object-contain footer-celular-image w-auto"
          />
        </a>
      </div>
    </motion.section>
  );
}
