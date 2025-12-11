"use client";

import {
  ArrowRight,
  Zap,
  Code,
  Cloud,
  Lock,
  Brain,
  BarChart3,
} from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";
import Image from "next/image";

const products = {
  es: [
    {
      id: 1,
      title: "Platform Analytics",
      description:
        "Análisis avanzado de datos con inteligencia artificial integrada para decisiones empresariales más inteligentes.",
      icon: BarChart3,
      tags: ["Analytics", "AI", "Dashboard"],
      features: [
        "Real-time analytics",
        "Predictive insights",
        "Custom dashboards",
      ],
      color: "from-blue-600/20 to-blue-400/20",
      borderColor: "border-blue-500/30",
      image: "/artificial-intelligence-trends.jpg",
    },
    {
      id: 2,
      title: "CloudSync Pro",
      description:
        "Sincronización segura en la nube con control total sobre tus datos y máxima disponibilidad.",
      icon: Cloud,
      tags: ["Cloud", "Storage", "Security"],
      features: [
        "99.9% uptime",
        "End-to-end encryption",
        "Multi-region backup",
      ],
      color: "from-cyan-600/20 to-cyan-400/20",
      borderColor: "border-cyan-500/30",
      image: "/cloud-computing-infrastructure.jpg",
    },
    {
      id: 3,
      title: "SecureVault",
      description:
        "Sistema de seguridad de nivel empresarial con protección contra todas las amenazas modernas.",
      icon: Lock,
      tags: ["Security", "Protection", "Compliance"],
      features: ["Military encryption", "24/7 monitoring", "Compliance ready"],
      color: "from-purple-600/20 to-purple-400/20",
      borderColor: "border-purple-500/30",
      image: "/devops-security-pipeline.jpg",
    },
    {
      id: 4,
      title: "AI Assistant",
      description:
        "Asistente inteligente potenciado por IA para automatizar tareas y mejorar productividad.",
      icon: Brain,
      tags: ["AI", "Automation", "Productivity"],
      features: ["Natural language", "Custom training", "24/7 availability"],
      color: "from-amber-600/20 to-amber-400/20",
      borderColor: "border-amber-500/30",
      image: "/machine-learning-production.jpg",
    },
    {
      id: 5,
      title: "DevTools Suite",
      description:
        "Suite completa de herramientas para desarrollo ágil con integración CI/CD perfecta.",
      icon: Code,
      tags: ["DevOps", "CI/CD", "Development"],
      features: ["Git integration", "Auto-deploy", "Performance monitoring"],
      color: "from-emerald-600/20 to-emerald-400/20",
      borderColor: "border-emerald-500/30",
      image: "/rest-api-development.jpg",
    },
    {
      id: 6,
      title: "PowerPerf",
      description:
        "Optimización de rendimiento extremo para aplicaciones de alto tráfico y baja latencia.",
      icon: Zap,
      tags: ["Performance", "Optimization", "Speed"],
      features: ["Sub-100ms latency", "Load balancing", "Auto-scaling"],
      color: "from-red-600/20 to-red-400/20",
      borderColor: "border-red-500/30",
      image: "/digital-transformation-business.jpg",
    },
  ],
  en: [
    {
      id: 1,
      title: "Platform Analytics",
      description:
        "Advanced data analytics with integrated artificial intelligence for smarter business decisions.",
      icon: BarChart3,
      tags: ["Analytics", "AI", "Dashboard"],
      features: [
        "Real-time analytics",
        "Predictive insights",
        "Custom dashboards",
      ],
      color: "from-blue-600/20 to-blue-400/20",
      borderColor: "border-blue-500/30",
      image: "/artificial-intelligence-trends.jpg",
    },
    {
      id: 2,
      title: "CloudSync Pro",
      description:
        "Secure cloud synchronization with complete control over your data and maximum availability.",
      icon: Cloud,
      tags: ["Cloud", "Storage", "Security"],
      features: [
        "99.9% uptime",
        "End-to-end encryption",
        "Multi-region backup",
      ],
      color: "from-cyan-600/20 to-cyan-400/20",
      borderColor: "border-cyan-500/30",
      image: "/cloud-computing-infrastructure.jpg",
    },
    {
      id: 3,
      title: "SecureVault",
      description:
        "Enterprise-grade security system with protection against all modern threats.",
      icon: Lock,
      tags: ["Security", "Protection", "Compliance"],
      features: ["Military encryption", "24/7 monitoring", "Compliance ready"],
      color: "from-purple-600/20 to-purple-400/20",
      borderColor: "border-purple-500/30",
      image: "/devops-security-pipeline.jpg",
    },
    {
      id: 4,
      title: "AI Assistant",
      description:
        "Intelligent assistant powered by AI to automate tasks and improve productivity.",
      icon: Brain,
      tags: ["AI", "Automation", "Productivity"],
      features: ["Natural language", "Custom training", "24/7 availability"],
      color: "from-amber-600/20 to-amber-400/20",
      borderColor: "border-amber-500/30",
      image: "/machine-learning-production.jpg",
    },
    {
      id: 5,
      title: "DevTools Suite",
      description:
        "Complete suite of tools for agile development with perfect CI/CD integration.",
      icon: Code,
      tags: ["DevOps", "CI/CD", "Development"],
      features: ["Git integration", "Auto-deploy", "Performance monitoring"],
      color: "from-emerald-600/20 to-emerald-400/20",
      borderColor: "border-emerald-500/30",
      image: "/rest-api-development.jpg",
    },
    {
      id: 6,
      title: "PowerPerf",
      description:
        "Extreme performance optimization for high-traffic applications with low latency.",
      icon: Zap,
      tags: ["Performance", "Optimization", "Speed"],
      features: ["Sub-100ms latency", "Load balancing", "Auto-scaling"],
      color: "from-red-600/20 to-red-400/20",
      borderColor: "border-red-500/30",
      image: "/digital-transformation-business.jpg",
    },
  ],
};

export function Products() {
  const { language } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const productList = products[language as "es" | "en"];

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <span className="text-sm font-semibold text-primary">
              {language === "es" ? "Nuestros Productos" : "Our Products"}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">
            {language === "es"
              ? "Soluciones Innovadoras"
              : "Innovative Solutions"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "es"
              ? "Descubre nuestro portafolio de productos tecnológicos diseñados para transformar tu negocio."
              : "Discover our portfolio of technological products designed to transform your business."}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productList.map((product, idx) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.id}
                onClick={() =>
                  setSelectedProduct(
                    selectedProduct === product.id ? null : product.id
                  )
                }
                className="group relative cursor-pointer overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${product.color} rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300`}
                />
                {/* Background Image */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-xl overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div
                  className={`relative bg-card/50 backdrop-blur-sm border ${product.borderColor} rounded-xl p-6 hover:border-primary/50 transition-all duration-300 h-full flex flex-col`}
                >
                  {/* Icon */}
                  <div className="mb-4 inline-flex">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-2">{product.title}</h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">
                    {product.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Features */}
                  {selectedProduct === product.id && (
                    <div className="mt-4 pt-4 border-t border-border space-y-2">
                      {product.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <div className="mt-4 inline-flex items-center gap-2 text-primary group-hover:gap-3 transition-all text-sm font-medium">
                    <span>
                      {language === "es" ? "Conocer más" : "Learn more"}
                    </span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
