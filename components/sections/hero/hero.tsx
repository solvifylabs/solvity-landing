"use client";

import { useLanguage } from "@/contexts/language-context";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { useRef, useEffect, useState } from "react";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { calculateGradientPosition } from "@/lib/gradient-utils";

export function Hero() {
  const { t } = useLanguage();
  const { x: mouseX, y: mouseY } = useMousePosition();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [gradientStyle, setGradientStyle] = useState({});

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.25 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  useEffect(() => {
    if (titleRef.current) {
      const gradientPos = calculateGradientPosition(
        mouseX,
        mouseY,
        titleRef.current
      );

      setGradientStyle({
        "--gradient-x": gradientPos.split(" ")[0],
        "--gradient-y": gradientPos.split(" ")[1],
      } as React.CSSProperties);
    }
  }, [mouseX, mouseY]);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-0 bg-background"
      aria-label="Hero"
    >
      {/* SOLO BACKGROUND PATHS */}
      <BackgroundPaths />

      {/* CONTENT */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-6">
          <motion.div
            className="flex justify-center mb-4"
            variants={itemVariants}
          >
            <div className="h-1 w-12 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </motion.div>

          <motion.h1
            ref={titleRef}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-balance leading-tight cursor-default relative"
            variants={itemVariants}
          >
            {t("hero.title")}
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed backdrop-blur-sm"
            variants={itemVariants}
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
            variants={itemVariants}
          >
            <motion.button
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/50 font-medium group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t("hero.cta")}
              <motion.div whileHover={{ x: 4 }}>
                <ArrowRight size={18} />
              </motion.div>
            </motion.button>

            <motion.button
              className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/10 transition-all font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t("hero.learn_more")}
            </motion.button>
          </motion.div>

          {/* Stats section */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 max-w-3xl mx-auto"
            variants={containerVariants}
          >
            {[
              { value: "500+", label: t("hero.projects") },
              { value: "50+", label: t("hero.clients") },
              { value: "12+", label: t("hero.years") },
              { value: "100%", label: t("hero.satisfaction") },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="p-4 rounded-lg bg-card/50 border border-border hover:border-primary/50 hover:bg-card transition-all duration-300 backdrop-blur-sm"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + idx * 0.1, duration: 0.6 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 "
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 ">
          <div className="w-6 h-10 border-2 border-muted rounded-full flex items-center justify-center relative overflow-hidden backdrop-blur-sm">
            <motion.div
              className="w-1 h-2 bg-primary rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <p className="text-xs text-muted-foreground backdrop-blur-sm">
            {t("hero.scroll")}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
