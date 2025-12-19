import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contato"
      className="w-full px-4 md:px-8 relative"
      style={{
        backgroundColor: "#0070E1",
        overflow: "visible",
        height: "500px",
        paddingTop: "62px",
      }}
    >
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12 max-w-7xl mx-auto h-full relative md:pl-[130px]">
        {/* Primeira Coluna */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <Image
            src="/logo3.svg"
            alt="Logo Guardize"
            width={120}
            height={60}
            className="mb-2"
          />
          <p className="text-white text-xs uppercase font-inter">POWERED BY</p>
          <Image
            src="/devialize.svg"
            alt="Devialize Logo"
            width={100}
            height={40}
          />
        </div>

        {/* Segunda Coluna - Centralizada */}
        <div className="flex flex-col items-start gap-3 text-white absolute left-1/2 -translate-x-1/2">
          <h3 className="font-termina font-bold text-lg md:text-xl uppercase">
            DÚVIDAS?
          </h3>
          <p className="font-inter text-sm md:text-base">
            Entre em contato conosco
          </p>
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
              href="https://x.com"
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
              href="https://instagram.com"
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
              href="https://linkedin.com"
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
        className="hidden md:block absolute"
        style={{
          right: "0",
          bottom: "0",
          zIndex: 10,
        }}
      >
        <Image
          src="/celular.png"
          alt="Celular"
          width={300}
          height={600}
          className="object-contain"
          style={{
            height: "550px",
            width: "auto",
          }}
        />
      </div>
    </footer>
  );
}
