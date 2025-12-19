import Image from "next/image";

export default function Intelligence() {
  const items = [
    {
      image: "/image1.png",
      subtitle: "Fácil de usar",
      text: "Referência em gestão de riscos para shoppings, unindo estratégia e tecnologia. Resultados reais:",
    },
    {
      image: "/image2.png",
      subtitle: "Em qualquer lugar",
      text: "Interface limpa desenhada desenhada para agilizar a rotina. Sem manuais complexos: você aprende a usar em minutos.",
    },
    {
      image: "/image3.png",
      subtitle: "Com inteligência artificial",
      text: "Algoritmos avançados que detectam rostos e analisam riscos automaticamente, sem falhas humanas",
    },
  ];

  return (
    <section id="inteligencia" className="w-full my-0">
      <div className="flex flex-col gap-4">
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
              <h2 className="font-termina font-normal text-white text-xl mb-2">
                {item.subtitle}
              </h2>
              <p className="font-inter text-white text-sm leading-relaxed">
                {item.text}
              </p>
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
    </section>
  );
}
