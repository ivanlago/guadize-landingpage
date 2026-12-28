"use client";

import type { Application } from "@splinetool/runtime";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export default function SplineCam() {
  const [app, setApp] = useState<Application | null>(null);

  useEffect(() => {
    if (!app) return;

    const { canvas } = app;
    const frame = canvas.parentElement;
    const hero = canvas.closest("#hero");
    if (!frame || !hero) return;

    app.setGlobalEvents(false);

    let pointerInHero = false;

    const leaveHero = () => {
      if (!pointerInHero) return;
      pointerInHero = false;
      canvas.dispatchEvent(new PointerEvent("pointerleave"));
    };

    const followPointer = (event: PointerEvent) => {
      if (event.target === canvas || event.pointerType !== "mouse") return;

      const { left, right, top, bottom } = hero.getBoundingClientRect();
      const { clientX, clientY } = event;
      if (
        !frame.clientWidth ||
        clientX < left ||
        clientX >= right ||
        clientY < top ||
        clientY >= bottom
      ) {
        leaveHero();
        return;
      }

      const pointer = { clientX, clientY, pointerType: event.pointerType };
      if (!pointerInHero) {
        pointerInHero = true;
        canvas.dispatchEvent(new PointerEvent("pointerenter", pointer));
      }
      canvas.dispatchEvent(new PointerEvent("pointermove", pointer));
    };

    const leaveWindow = (event: PointerEvent) => {
      if (!event.relatedTarget) leaveHero();
    };

    // O menu fixo é irmão da Hero, por isso a escuta ocorre na janela.
    window.addEventListener("pointermove", followPointer, {
      capture: true,
      passive: true,
    });
    window.addEventListener("pointerout", leaveWindow);
    window.addEventListener("blur", leaveHero);

    return () => {
      window.removeEventListener("pointermove", followPointer, true);
      window.removeEventListener("pointerout", leaveWindow);
      window.removeEventListener("blur", leaveHero);
    };
  }, [app]);

  return (
    <div className="absolute z-0 hero-spline-wrapper" aria-hidden="true">
      <Spline
        scene="/scene.splinecode"
        wasmPath="/"
        onLoad={setApp}
        style={{
          position: "absolute",
          inset: "var(--hero-camera-top) auto auto var(--hero-camera-left)",
          width: "var(--hero-camera-size)",
          height: "var(--hero-camera-size)",
        }}
      />
    </div>
  );
}
