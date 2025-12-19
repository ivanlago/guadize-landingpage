import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-start pt-33 pb-15 px-4 md:pl-[130px] md:pr-[60px] w-full min-h-screen"
      style={{
        background:
          "linear-gradient(to right, rgba(0, 112, 225, 0.20) 0%, rgba(0, 112, 225, 0.00) 100%)",
      }}
    >
      {/* Logo */}
      <div className="mb-6 md:mb-8">
        <Image
          src="/logo guardize.svg"
          alt="Guardize Logo"
          width={85}
          height={93}
          priority
          className="w-16 h-auto md:w-[85px]"
        />
      </div>

      {/* Título */}
      <h1
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
        style={{
          color: "#091213",
          maxWidth: "100%",
        }}
      >
        Segurança 24h
      </h1>
      <h1
        className="font-termina font-bold text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
        style={{
          color: "#091213",
          maxWidth: "100%",
        }}
      >
        com a precisão do
      </h1>
      <h1
        className="font-termina font-bold text-left mb-2 md:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight"
        style={{
          color: "#091213",
          maxWidth: "100%",
        }}
      >
        reconhecimento facial.
      </h1>

      {/* Texto */}
      <p className="font-inter text-left mb-6 md:mb-8 text-[#737373] text-base sm:text-lg md:text-xl lg:text-2xl mt-4 md:mt-0">
        Identifica, monitora e alerta sua equipe.
      </p>

      {/* Botão Simular Plano */}
      <a
        href="#simular"
        className="flex items-center gap-2 font-instrument-sans cursor-pointer hover:opacity-80 transition-opacity text-sm md:text-base"
        style={{
          color: "#091213",
        }}
      >
        <Image
          src="/seta.svg"
          alt="Seta"
          width={24}
          height={24}
          className="w-5 h-5 md:w-6 md:h-6"
        />
        <span>Simular Plano</span>
      </a>
    </section>
  );
}
