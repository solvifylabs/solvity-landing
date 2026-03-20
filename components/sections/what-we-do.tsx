"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, type Variants } from "framer-motion";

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
    image: "/solvify.webp",
    category: "Fintech",
    link: "https://example.com/banking",
  },
  {
    id: 2,
    titleEs: "E-commerce Escalable",
    titleEn: "Scalable E-commerce",
    descriptionEs: "Solución de tienda online con millones de usuarios",
    descriptionEn: "Online store solution with millions of users",
    image: "/solvify.webp",
    category: "E-commerce",
    link: "https://example.com/ecommerce",
  },
  {
    id: 3,
    titleEs: "Sistema de Gestión Empresarial",
    titleEn: "Enterprise Management System",
    descriptionEs: "ERP personalizado para optimizar operaciones",
    descriptionEn: "Custom ERP to optimize operations",
    image: "/solvify.webp",
    category: "Enterprise",
    link: "https://example.com/erp",
  },
];

export function WhatWeDo() {
  const { t, language } = useLanguage();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <motion.section
      id="about"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#111113] overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Ambient blobs */}
      <div className="absolute bottom-0 left-1/4 w-80 h-64 rounded-full bg-purple-700/6 blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-60 h-60 rounded-full bg-[#0a84ff]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto relative">
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-semibold mb-4"
            variants={itemVariants}
          >
            {t("whatwedo.title")}
          </motion.h2>
          <motion.p
            className="text-lg max-w-3xl leading-relaxed"
            style={{ color: "var(--ios-label-secondary)" }}
            variants={itemVariants}
          >
            {t("whatwedo.description")}
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <motion.div
                className="group relative rounded-2xl overflow-hidden h-64 cursor-pointer border border-white/8"
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={language === "es" ? project.titleEs : project.titleEn}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-80" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-end justify-between p-6 z-10">
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/15 text-white backdrop-blur-sm border border-white/10">
                    {project.category}
                  </span>

                  <div className="w-full">
                    <h3 className="text-lg font-medium text-white mb-1">
                      {language === "es" ? project.titleEs : project.titleEn}
                    </h3>
                    <p
                      className="text-sm flex items-center gap-2"
                      style={{ color: "rgba(255,255,255,0.7)" }}
                    >
                      <span>
                        {language === "es"
                          ? project.descriptionEs
                          : project.descriptionEn}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
