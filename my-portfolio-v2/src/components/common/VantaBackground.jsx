// src/components/common/VantaBackground.jsx
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function VantaBackground() {
  const vantaRef = useRef(null);
  const [effect, setEffect] = useState(null);

  useEffect(() => {
    let vantaEffect;

    // Vanta's dist bundle expects a global THREE — Vite's ESM import
    // doesn't always satisfy that, so we set it explicitly.
    window.THREE = THREE;

    import("vanta/dist/vanta.globe.min").then((module) => {
      const GLOBE = module.default;
      vantaEffect = GLOBE({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x5865f2,
        color2: 0x23a559,
        backgroundColor: 0x0d0f13,
        size: 1.2,
        points: 12.0,
      });
      setEffect(vantaEffect);
    });

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        
      }}
    />
  );
}