"use client";

import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export default function SplineCam() {
  return (
    <div
      className="hidden lg:block absolute right-[-1400px] z-10 p-0 m-0 hero-spline-wrapper"
      style={{
        pointerEvents: "auto",
        opacity: 1,
        visibility: "visible",
        width: "auto",
        height: "auto",
        top: "50px",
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
    </div>
  );
}
