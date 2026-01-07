"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Intelligence() {
  const items = [
    {
      image: "/image1.png",
      imageMobile: "/image-1.png",
      subtitle: "Alertas em Tempo Real",
      text: "Seja notificado instantaneamente no seu smartphone assim que o sistema identificar uma presença humana.",
    },
    {
      image: "/image2.png",
      imageMobile: "/image-2.png",
      subtitle: "Em qualquer lugar",
      text: "Interface limpa desenhada para agilizar a rotina. Sem manuais complexos: você aprende a usar em minutos.",
    },
    {
      image: "/image3.png",
      imageMobile: "/image-3.png",
      subtitle: "Com inteligência artificial",
      text: "Algoritmos avançados que detectam rostos e analisam riscos automaticamente, sem falhas humanas",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Carousel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000); // Muda a cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      // id="inteligencia"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full my-0"
    >
      {/* Div com gradiente antes das imagens em desktop */}
      {/* <div
        className="w-full"
        style={{
          height: "130px",
          background:
            "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
        }}
      /> */}
      {/* Desktop Layout */}
      <div className="hidden lg:flex flex-col gap-4">
        {items.map((item, index) => (
          <div
            key={item.subtitle}
            className="relative flex items-center justify-start"
            style={{
              height: "435px",
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Imagem opacidade.png sobreposta na segunda e terceira div (image2.png e image3.png) */}
            {(index === 1 || index === 2) && (
              <div className="absolute inset-0 z-0">
                <Image
                  src="/opacidade.png"
                  alt="Opacidade"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            {/* Linha superior */}
            <div
              className="absolute left-0 right-0"
              style={{
                top: "55px",
                height: "1px",
                background:
                  "linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 100%)",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />

            {/* Conteúdo */}
            <div className="flex flex-col justify-center pl-4 md:pl-[130px] w-full md:w-[370px] pr-4 md:pr-0 relative z-10">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="font-termina font-normal text-white text-xl mb-2"
              >
                {item.subtitle}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-inter text-white text-sm leading-relaxed"
              >
                {item.text}
              </motion.p>
            </div>

            {/* Linha inferior */}
            <div
              className="absolute left-0 right-0"
              style={{
                bottom: "55px",
                height: "1px",
                background:
                  "linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 100%)",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />
          </div>
        ))}
      </div>

      {/* Mobile Carousel - Inclui iPad Air e iPad Mini */}
      <div className="lg:hidden">
        {/* Div com gradiente antes do carousel */}
        <div
          className="w-full"
          style={{
            height: "60px",
            background:
              "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
          }}
        />
        <div className="relative px-10 -mt-[30px]">
          <div className="relative w-full overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {items.map((item, index) => (
                <div
                  key={`mobile-${item.subtitle}`}
                  className="relative flex items-center justify-start w-full shrink-0"
                  style={{
                    minHeight: "auto",
                  }}
                >
                  <div className="relative w-full">
                    <Image
                      src={item.imageMobile}
                      alt={item.subtitle}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />

                    {/* Imagem opacidade.png sobreposta na segunda e terceira div */}
                    {(index === 1 || index === 2) && (
                      <div className="absolute inset-0">
                        <Image
                          src="/opacidade.png"
                          alt="Opacidade"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {/* Linha superior */}
                    <div
                      className="absolute left-0 right-0"
                      style={{
                        top: "55px",
                        height: "1px",
                        background:
                          "linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 100%)",
                        pointerEvents: "none",
                        zIndex: 1,
                      }}
                    />

                    {/* Conteúdo */}
                    <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-center pl-4 w-full pr-4 pb-8 z-10">
                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="font-termina font-normal text-white text-lg md:text-xl mb-2"
                      >
                        {item.subtitle}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="font-inter text-white text-xs md:text-sm leading-relaxed"
                      >
                        {item.text}
                      </motion.p>
                    </div>

                    {/* Linha inferior */}
                    <div
                      className="absolute left-0 right-0"
                      style={{
                        bottom: "55px",
                        height: "1px",
                        background:
                          "linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 100%)",
                        pointerEvents: "none",
                        zIndex: 1,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Marcadores (dots) */}
        <div className="flex justify-center gap-2 mt-4 pb-4">
          {items.map((item, index) => (
            <button
              key={`dot-${item.subtitle}`}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentSlide === index ? "w-8" : ""
              }`}
              style={{
                backgroundColor: currentSlide === index ? "#D9D9D9" : "#D9D9D9",
                opacity: currentSlide === index ? 1 : 0.5,
              }}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
