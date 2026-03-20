"use client";

import { Zap, Code, Cloud, Lock, Brain, BarChart3 } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { motion, type Variants } from "framer-motion";

const products = [
  { key: "analytics",   icon: BarChart3, wide: true,  gradient: "from-blue-500 to-cyan-500" },
  { key: "cloudsync",   icon: Cloud,     wide: false, gradient: "from-green-500 to-emerald-500" },
  { key: "securevault", icon: Lock,      wide: false, gradient: "from-red-500 to-rose-500" },
  { key: "ai",          icon: Brain,     wide: false, gradient: "from-orange-500 to-red-500" },
  { key: "devtools",    icon: Code,      wide: false, gradient: "from-purple-500 to-pink-500" },
  { key: "powerperf",   icon: Zap,       wide: true,  gradient: "from-yellow-400 to-orange-500" },
];

const content: Record<string, Record<string, { title: string; desc: string }>> = {
  es: {
    analytics: {
      title: "Platform Analytics",
      desc: "Análisis avanzado de datos con inteligencia artificial integrada para decisiones empresariales más inteligentes.",
    },
    cloudsync: {
      title: "CloudSync Pro",
      desc: "Sincronización segura en la nube con control total sobre tus datos y máxima disponibilidad.",
    },
    securevault: {
      title: "SecureVault",
      desc: "Sistema de seguridad de nivel empresarial con protección contra todas las amenazas modernas.",
    },
    ai: {
      title: "AI Assistant",
      desc: "Asistente inteligente potenciado por IA para automatizar tareas y mejorar productividad.",
    },
    devtools: {
      title: "DevTools Suite",
      desc: "Suite completa de herramientas para desarrollo ágil con integración CI/CD perfecta.",
    },
    powerperf: {
      title: "PowerPerf",
      desc: "Optimización de rendimiento extremo para aplicaciones de alto tráfico y baja latencia.",
    },
  },
  en: {
    analytics: {
      title: "Platform Analytics",
      desc: "Advanced data analytics with integrated artificial intelligence for smarter business decisions.",
    },
    cloudsync: {
      title: "CloudSync Pro",
      desc: "Secure cloud synchronization with complete control over your data and maximum availability.",
    },
    securevault: {
      title: "SecureVault",
      desc: "Enterprise-grade security system with protection against all modern threats.",
    },
    ai: {
      title: "AI Assistant",
      desc: "Intelligent assistant powered by AI to automate tasks and improve productivity.",
    },
    devtools: {
      title: "DevTools Suite",
      desc: "Complete suite of tools for agile development with perfect CI/CD integration.",
    },
    powerperf: {
      title: "PowerPerf",
      desc: "Extreme performance optimization for high-traffic applications with low latency.",
    },
  },
};

export function Products() {
  const { language } = useLanguage();
  const lang = language as "es" | "en";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

  return (
    <motion.section
      id="products"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#111113]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >

      <div className="container mx-auto relative">
        {/* Editorial header — left aligned */}
        <motion.div
          className="mb-16 max-w-xl"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-medium text-[#0a84ff] uppercase tracking-widest mb-3">
            {lang === "es" ? "Nuestros Productos" : "Our Products"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold">
            {lang === "es" ? "Soluciones Innovadoras" : "Innovative Solutions"}
          </h2>
        </motion.div>

        {/* Bento grid — 4 col on lg, 2 on md */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map(({ key, icon: Icon, wide, gradient }) => (
            <motion.div
              key={key}
              className={`group relative rounded-2xl border border-white/8 overflow-hidden transition-colors duration-300 ${
                wide
                  ? "lg:col-span-2 flex flex-row items-center gap-6 p-7"
                  : "flex flex-col p-6"
              }`}
              style={{ background: "rgba(28,28,30,0.6)" }}
              variants={itemVariants}
              whileHover={{ y: -3, borderColor: "rgba(10,132,255,0.25)" }}
            >
              {/* Left accent bar (visible on hover) */}
              <div className="absolute left-0 top-4 bottom-4 w-px bg-[#0a84ff]/0 group-hover:bg-[#0a84ff]/50 transition-colors duration-300 rounded-full" />

              {/* Wide card: faint inner gradient */}
              {wide && (
                <div className="absolute inset-0 bg-linear-to-br from-[#0a84ff]/5 to-transparent pointer-events-none" />
              )}

              <div
                className={`relative shrink-0 w-11 h-11 rounded-xl bg-linear-to-br ${gradient} flex items-center justify-center p-2.5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ease-out ${
                  wide ? "" : "mb-5"
                }`}
              >
                <Icon className="w-full h-full text-white" />
              </div>

              <div className="relative">
                <h3 className="text-base font-medium mb-1.5">
                  {content[lang][key].title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ios-label-secondary)" }}
                >
                  {content[lang][key].desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
