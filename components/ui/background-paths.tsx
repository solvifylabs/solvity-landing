"use client";
import { motion } from "framer-motion";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 12 }, (_, i) => {
    const offset = i * 20 * position;
    const v = i * 15;
    const d = `M-${380 - offset} -${189 + v}C-${380 - offset} -${189 + v} -${
      312 - offset
    } ${216 - v} ${152 - offset} ${343 - v}C${616 - offset} ${470 - v} ${
      684 - offset
    } ${875 - v} ${684 - offset} ${875 - v}`;
    return {
      id: i,
      d,
      strokeWidth: 1.5 + i * 0.1, // Más grueso
      opacity: 0.25 + i * 0.05, // Más visible
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden
      >
        <title>Background Paths</title>
        {paths.map((p) => (
          <motion.path
            key={p.id}
            d={p.d}
            stroke="#0066ff"
            strokeWidth={p.strokeWidth}
            strokeOpacity={p.opacity}
            fill="none"
            initial={{
              pathLength: 0.3,
            }}
            animate={{
              pathLength: [0.3, 0.9, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 15 + (p.id % 3) * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export function BackgroundPaths() {
  return (
    <div className="absolute inset-0  overflow-hidden">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
    </div>
  );
}
