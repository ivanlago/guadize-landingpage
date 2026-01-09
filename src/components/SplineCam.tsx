"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export default function SplineCam() {
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Previne que o Spline processe o evento
      e.stopImmediatePropagation();
      
      // Aplica scroll diretamente
      window.scrollBy({
        top: e.deltaY,
        left: e.deltaX || 0,
        behavior: "auto",
      });
      
      // Previne comportamento padrão apenas no canvas
      e.preventDefault();
    };

    const splineEl = document.getElementById("spline-container");
    
    // Função para configurar quando o canvas estiver disponível
    const setupListeners = () => {
      const canvas = splineEl?.querySelector("canvas");
      
      if (canvas) {
        canvas.addEventListener("wheel", handleWheel, { passive: false, capture: true });
      }
      
      // Também no container como fallback
      if (splineEl) {
        splineEl.addEventListener("wheel", handleWheel, { passive: false, capture: true });
      }
    };

    // Tenta configurar imediatamente
    setupListeners();

    // Observa mudanças no DOM para quando o canvas carregar
    const observer = new MutationObserver(() => {
      setupListeners();
    });

    if (splineEl) {
      observer.observe(splineEl, {
        childList: true,
        subtree: true,
      });
    }

    // Tenta após delays para garantir que o Spline carregou
    const timeouts = [
      setTimeout(setupListeners, 500),
      setTimeout(setupListeners, 1500),
    ];

    return () => {
      observer.disconnect();
      timeouts.forEach(clearTimeout);
      
      const canvas = splineEl?.querySelector("canvas");
      canvas?.removeEventListener("wheel", handleWheel, true);
      splineEl?.removeEventListener("wheel", handleWheel, true);
    };
  }, []);

  return (
    <section
      id="spline-container"
      className="hidden lg:block absolute right-[-1350px] z-0 p-0 m-0 hero-spline-wrapper spline-cam-no-interaction"
      style={{
        pointerEvents: "none",
        opacity: 1,
        visibility: "visible",
        width: "auto",
        height: "auto",
        top: "160px",
        transform: "scale(1.0) translateY(0)",
        transformOrigin: "top right",
        padding: "0",
        margin: "0",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      <Spline
        scene="scene.splinecode"
        wasmPath="/"
        style={{
          cursor: "default",
        }}
      />
    </section>
  );
}
