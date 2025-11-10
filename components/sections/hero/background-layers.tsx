"use client";

import { motion } from "framer-motion";
import { AnimatedParticles } from "@/components/animated-particles";
import { BackgroundPaths } from "@/components/ui/background-paths";

export function BackgroundLayers({
  parallaxRef,
  mousePosition,
}: {
  parallaxRef: React.RefObject<HTMLDivElement>;
  mousePosition: { x: number; y: number };
}) {
  return (
    <>
      {/* Capa más atrás: las líneas */}
      <div className="absolute inset-0 -z-40 h-full">
        <BackgroundPaths />
      </div>

      {/* Capa parallax */}
      <div ref={parallaxRef} className="absolute inset-0 -z-30">
        {/* Hex Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-15">
          <defs>
            <pattern
              id="hexPattern"
              width="100"
              height="115"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M50,0 L100,28 L100,86 L50,115 L0,86 L0,28 Z"
                stroke="#0066ff"
                strokeWidth="1"
                fill="none"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexPattern)" />
        </svg>

        {/* Grid con parallax del mouse */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,102,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.4) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            transform: `translateY(${mousePosition.y * 10}px)`,
          }}
        />

        <AnimatedParticles />

        {/* Círculos animados */}
        <motion.div
          className="absolute top-1/4 right-1/3 w-72 h-72 rounded-full border border-[#0066ff]/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#0066ff]/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </>
  );
}
