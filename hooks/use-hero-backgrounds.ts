"use client";
import { useEffect, useRef, useState } from "react";

export function useHeroBackground() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    let rafId: number | null = null;

    const updateParallax = () => {
      if (!parallaxRef.current) return;
      const scrollY = window.scrollY;
      // Efecto parallax más pronunciado
      parallaxRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      rafId = null;
    };

    const onScroll = () => {
      if (rafId == null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Ejecutar una vez para posición inicial
    updateParallax();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      if (rafId == null) {
        rafId = requestAnimationFrame(() => {
          setMousePosition({
            x: Math.max(0, Math.min(1, x)),
            y: Math.max(0, Math.min(1, y)),
          });
          rafId = null;
        });
      }
    };

    // Inicializar en el centro
    setMousePosition({ x: 0.5, y: 0.5 });

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  return { parallaxRef, containerRef, mousePosition };
}
