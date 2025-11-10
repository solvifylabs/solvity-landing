"use client";

import { useLanguage } from "@/contexts/language-context";
import { Code, Cloud, Shield, Settings, Brain } from "lucide-react";
import { motion } from "framer-motion";

const serviceIcons = {
  consulting: Code,
  development: Code,
  cloud: Cloud,
  ai: Brain,
  devops: Settings,
  security: Shield,
};

export function Services() {
  const { t } = useLanguage();

  const services = [
    {
      key: "consulting",
      icon: "consulting",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      key: "development",
      icon: "development",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      key: "cloud",
      icon: "cloud",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      key: "ai",
      icon: "ai",
      gradient: "from-orange-500 to-red-500",
    },
    {
      key: "devops",
      icon: "devops",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      key: "security",
      icon: "security",
      gradient: "from-red-500 to-rose-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
      >
        {/* Top-right quadrilateral */}
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-50"
          style={{
            clipPath: "polygon(100% 0%, 0% 100%, 100% 100%)",
            background:
              "linear-gradient(135deg, rgba(0, 102, 255, 0.15) 0%, transparent 100%)",
          }}
        />
        {/* Bottom-left quadrilateral */}
        <div
          className="absolute bottom-0 left-0 w-80 h-80 opacity-40"
          style={{
            clipPath: "polygon(0% 0%, 100% 100%, 0% 100%)",
            background:
              "linear-gradient(45deg, rgba(0, 102, 255, 0.1) 0%, transparent 100%)",
          }}
        />
        {/* Center animated quadrilateral */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-96 h-96"
          style={{
            clipPath: "polygon(25% 0%, 75% 0%, 100% 75%, 0% 100%)",
            background:
              "linear-gradient(225deg, rgba(0, 102, 255, 0.08) 0%, transparent 100%)",
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </motion.div>

      <div className="container mx-auto relative z-10">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2 className="text-3xl sm:text-4xl font-bold mb-6">
            {t("services.title")}
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => {
            const IconComponent =
              serviceIcons[service.icon as keyof typeof serviceIcons];

            return (
              <motion.div
                key={service.key}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300"
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  boxShadow: "0 10px 30px rgba(0, 102, 255, 0.15)",
                }}
              >
                <motion.div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} p-3 mb-4`}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconComponent className="w-full h-full text-white" />
                </motion.div>

                <motion.h3 className="text-xl font-bold mb-2">
                  {t(`services.${service.key}`)}
                </motion.h3>
                <motion.p className="text-muted-foreground text-sm leading-relaxed">
                  {t(`services.${service.key}.desc`)}
                </motion.p>

                <motion.div className="mt-4 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {t("common.learn_more")} →
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
