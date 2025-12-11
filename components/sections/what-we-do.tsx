"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface Project {
  id: number;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  image: string;
  category: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    titleEs: "Transformación Digital Bancaria",
    titleEn: "Banking Digital Transformation",
    descriptionEs: "Plataforma integral de servicios financieros",
    descriptionEn: "Comprehensive financial services platform",
    image: "/digital-transformation-business.jpg",
    category: "Fintech",
    link: "https://example.com/banking",
  },
  {
    id: 2,
    titleEs: "E-commerce Escalable",
    titleEn: "Scalable E-commerce",
    descriptionEs: "Solución de tienda online con millones de usuarios",
    descriptionEn: "Online store solution with millions of users",
    image: "/cloud-computing-infrastructure.jpg",
    category: "E-commerce",
    link: "https://example.com/ecommerce",
  },
  {
    id: 3,
    titleEs: "Sistema de Gestión Empresarial",
    titleEn: "Enterprise Management System",
    descriptionEs: "ERP personalizado para optimizar operaciones",
    descriptionEn: "Custom ERP to optimize operations",
    image: "/rest-api-development.jpg",
    category: "Enterprise",
    link: "https://example.com/erp",
  },
];

export function WhatWeDo() {
  const { t, language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
      />

      <div className="container mx-auto relative z-10">
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-6"
            variants={itemVariants}
          >
            {t("whatwedo.title")}
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-3xl leading-relaxed"
            variants={itemVariants}
          >
            {t("whatwedo.description")}
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, idx) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <motion.div
                className="group relative rounded-xl overflow-hidden h-64 cursor-pointer"
                variants={itemVariants}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                  boxShadow: "0 20px 60px rgba(0, 102, 255, 0.3)",
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  },
                }}
              >
                {/* Image Container */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    scale: 1,
                  }}
                  whileHover={{
                    scale: 1.1,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    },
                  }}
                >
                  <Image
                    src={project.image}
                    alt={language === "es" ? project.titleEs : project.titleEn}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </motion.div>

                {/* Gradient Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30"
                  animate={{ opacity: 1 }}
                  whileHover={{
                    opacity: 0.85,
                    transition: {
                      duration: 0.4,
                      ease: [0.4, 0, 0.2, 1],
                    },
                  }}
                />

                {/* Content Container */}
                <motion.div
                  className="absolute inset-0 flex flex-col items-end justify-between p-6 z-10"
                  animate={{ padding: "1.5rem" }}
                  whileHover={{
                    padding: "1.75rem",
                    transition: {
                      type: "spring",
                      stiffness: 400,
                      damping: 25,
                    },
                  }}
                >
                  {/* Category Badge */}
                  <motion.span
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/80 text-primary-foreground backdrop-blur-sm"
                    animate={{ scale: 1, y: 0 }}
                    whileHover={{
                      scale: 1.05,
                      y: -2,
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      },
                    }}
                  >
                    {project.category}
                  </motion.span>

                  {/* Text Content */}
                  <div className="w-full">
                    <motion.h3
                      className="text-xl font-bold mb-2"
                      animate={{ color: "#ffffff", y: 0 }}
                      whileHover={{
                        color: "rgb(0, 102, 255)",
                        y: -2,
                        transition: {
                          duration: 0.3,
                          ease: [0.4, 0, 0.2, 1],
                        },
                      }}
                    >
                      {language === "es" ? project.titleEs : project.titleEn}
                    </motion.h3>
                    <motion.p
                      className="text-sm text-gray-200 flex items-center"
                      animate={{ gap: "0.5rem" }}
                      whileHover={{
                        gap: "0.75rem",
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        },
                      }}
                    >
                      <span>
                        {language === "es"
                          ? project.descriptionEs
                          : project.descriptionEn}
                      </span>
                      <motion.div
                        animate={{ x: 0, opacity: 0.8 }}
                        whileHover={{
                          x: 4,
                          opacity: 1,
                          transition: {
                            type: "spring",
                            stiffness: 500,
                            damping: 20,
                          },
                        }}
                      >
                        <ArrowRight size={14} />
                      </motion.div>
                    </motion.p>
                  </div>
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
