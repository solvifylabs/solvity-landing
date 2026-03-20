"use client";

import { useLanguage } from "@/contexts/language-context";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";

export function Hero() {
  const { t } = useLanguage();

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
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-0 bg-[#0d0d0f]"
      aria-label="Hero"
    >
      {/* Animated SVG paths */}
      <BackgroundPaths />

      {/* Color blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#0a84ff]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-purple-600/8 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-60 rounded-full bg-[#0a84ff]/5 blur-3xl pointer-events-none" />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-6">
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-semibold text-balance leading-tight"
            variants={itemVariants}
          >
            {t("hero.title")}
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl max-w-3xl mx-auto text-balance leading-relaxed backdrop-blur-xl transition-opacity duration-200"
            style={{ color: "var(--ios-label-secondary)" }}
            variants={itemVariants}
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
            variants={itemVariants}
          >
            <motion.button
              className="inline-flex items-center justify-center gap-2 bg-[#0a84ff] text-white px-8 py-3 rounded-xl hover:bg-[#0a84ff]/90 transition-colors font-medium"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              {t("hero.cta")}
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              className="inline-flex items-center justify-center gap-2 bg-white/8 border border-white/12 text-white px-8 py-3 rounded-xl backdrop-blur-xl transition-opacity duration-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              {t("hero.learn_more")}
            </motion.button>
          </motion.div>

          {/* Stats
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
                className="p-4 rounded-2xl bg-white/5 border border-white/8 backdrop-blur-xl transition-opacity duration-200"
                variants={itemVariants}
                whileHover={{ opacity: 0.75 }}
              >
                <motion.div
                  className="text-2xl font-semibold text-[#0a84ff]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + idx * 0.1, duration: 0.6 }}
                >
                  {stat.value}
                </motion.div>
                <div
                  className="text-xs mt-1"
                  style={{ color: "var(--ios-label-secondary)" }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div> */}
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-center justify-center relative overflow-hidden">
            <div className="w-1 h-2 bg-[#0a84ff] rounded-full" />
          </div>
          <p className="text-xs" style={{ color: "var(--ios-label-tertiary)" }}>
            {t("hero.scroll")}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
