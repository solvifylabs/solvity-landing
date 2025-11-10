"use client";

import { LanguageProvider, useLanguage } from "@/contexts/language-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Code2, Users, Calendar } from "lucide-react";

interface ProjectDetail {
  id: number;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  longDescriptionEs: string;
  longDescriptionEn: string;
  image: string;
  category: string;
  link: string;
  technologiesEs: string[];
  technologiesEn: string[];
  teamSize: number;
  duration: string;
  resultsEs: string[];
  resultsEn: string[];
}

const projectsData: Record<number, ProjectDetail> = {
  1: {
    id: 1,
    titleEs: "Transformación Digital Bancaria",
    titleEn: "Banking Digital Transformation",
    descriptionEs: "Plataforma integral de servicios financieros",
    descriptionEn: "Comprehensive financial services platform",
    longDescriptionEs:
      "Desarrollamos una plataforma bancaria completamente modernizada que integra servicios de banca digital, pagos en tiempo real, inversiones y gestión de portafolio. La solución maneja millones de transacciones diarias con máxima seguridad y cumplimiento normativo.",
    longDescriptionEn:
      "We developed a fully modernized banking platform that integrates digital banking services, real-time payments, investments, and portfolio management. The solution handles millions of daily transactions with maximum security and regulatory compliance.",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    category: "Fintech",
    link: "https://example.com/banking",
    technologiesEs: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Kubernetes",
      "Stripe API",
      "Machine Learning",
    ],
    technologiesEn: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Kubernetes",
      "Stripe API",
      "Machine Learning",
    ],
    teamSize: 45,
    duration: "18 meses",
    resultsEs: [
      "500K+ usuarios activos",
      "99.99% uptime",
      "$2B+ en transacciones procesadas",
      "Reducción de fraude del 95%",
    ],
    resultsEn: [
      "500K+ active users",
      "99.99% uptime",
      "$2B+ transactions processed",
      "95% fraud reduction",
    ],
  },
  2: {
    id: 2,
    titleEs: "E-commerce Escalable",
    titleEn: "Scalable E-commerce",
    descriptionEs: "Solución de tienda online con millones de usuarios",
    descriptionEn: "Online store solution with millions of users",
    longDescriptionEs:
      "Plataforma de comercio electrónico altamente escalable que soporta millones de visitantes simultáneos. Incluye recomendaciones personalizadas con IA, checkout optimizado y panel de vendedor avanzado.",
    longDescriptionEn:
      "Highly scalable e-commerce platform supporting millions of simultaneous visitors. Includes AI-powered personalized recommendations, optimized checkout, and advanced seller dashboard.",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    category: "E-commerce",
    link: "https://example.com/ecommerce",
    technologiesEs: [
      "Next.js",
      "Python",
      "Elasticsearch",
      "Redis",
      "AWS",
      "TensorFlow",
    ],
    technologiesEn: [
      "Next.js",
      "Python",
      "Elasticsearch",
      "Redis",
      "AWS",
      "TensorFlow",
    ],
    teamSize: 38,
    duration: "15 meses",
    resultsEs: [
      "5M+ SKUs",
      "$100M+ GMV anual",
      "30% aumento en conversión",
      "2.5s página promedio",
    ],
    resultsEn: [
      "5M+ SKUs",
      "$100M+ annual GMV",
      "30% conversion increase",
      "2.5s average page",
    ],
  },
  3: {
    id: 3,
    titleEs: "Sistema de Gestión Empresarial",
    titleEn: "Enterprise Management System",
    descriptionEs: "ERP personalizado para optimizar operaciones",
    descriptionEn: "Custom ERP to optimize operations",
    longDescriptionEs:
      "Sistema ERP empresarial personalizado que integra todas las operaciones de negocio: finanzas, inventario, recursos humanos, proyectos y análitica. Reduce costos operativos y mejora la toma de decisiones.",
    longDescriptionEn:
      "Custom enterprise ERP system integrating all business operations: finance, inventory, HR, projects, and analytics. Reduces operational costs and improves decision-making.",
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    category: "Enterprise",
    link: "https://example.com/erp",
    technologiesEs: [
      "Java",
      "Spring Boot",
      "Oracle",
      "React",
      "Docker",
      "Microservicios",
    ],
    technologiesEn: [
      "Java",
      "Spring Boot",
      "Oracle",
      "React",
      "Docker",
      "Microservices",
    ],
    teamSize: 52,
    duration: "24 meses",
    resultsEs: [
      "40% reducción costos",
      "50+ módulos",
      "10K+ usuarios",
      "ISO 27001 certified",
    ],
    resultsEn: [
      "40% cost reduction",
      "50+ modules",
      "10K+ users",
      "ISO 27001 certified",
    ],
  },
};

function ProjectDetailContent({ params }: { params: { id: string } }) {
  const { t, language } = useLanguage();
  const project = projectsData[Number.parseInt(params.id)];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Proyecto no encontrado</h1>
          <Link href="/" className="text-primary hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* Back button */}
        <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link
              href="/#about"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <ArrowLeft size={20} />
              {language === "es" ? "Volver a Proyectos" : "Back to Projects"}
            </Link>
          </div>
        </div>

        {/* Hero section */}
        <section
          className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
          style={{ background: project.image }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="container mx-auto relative z-10">
            <div className="mb-8">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary text-sm font-semibold mb-6">
                {project.category}
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
              {language === "es" ? project.titleEs : project.titleEn}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl">
              {language === "es"
                ? project.descriptionEs
                : project.descriptionEn}
            </p>
          </div>
        </section>

        {/* Content section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  {language === "es" ? "Descripción" : "Description"}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {language === "es"
                    ? project.longDescriptionEs
                    : project.longDescriptionEn}
                </p>
              </div>

              {/* Results */}
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  {language === "es" ? "Resultados" : "Results"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(language === "es"
                    ? project.resultsEs
                    : project.resultsEn
                  ).map((result, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-colors"
                    >
                      <p className="font-semibold text-primary mb-1">✓</p>
                      <p className="text-foreground">{result}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  {language === "es" ? "Tecnologías" : "Technologies"}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {(language === "es"
                    ? project.technologiesEs
                    : project.technologiesEn
                  ).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium hover:border-primary/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project info card */}
              <div className="p-6 rounded-xl bg-card border border-border/50 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Users size={20} className="text-primary" />
                    <p className="text-sm text-muted-foreground">
                      {language === "es" ? "Equipo" : "Team"}
                    </p>
                  </div>
                  <p className="text-2xl font-bold">
                    {project.teamSize}+{" "}
                    {language === "es" ? "personas" : "people"}
                  </p>
                </div>

                <div className="border-t border-border/30" />

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar size={20} className="text-primary" />
                    <p className="text-sm text-muted-foreground">
                      {language === "es" ? "Duración" : "Duration"}
                    </p>
                  </div>
                  <p className="text-2xl font-bold">{project.duration}</p>
                </div>

                <div className="border-t border-border/30" />

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Code2 size={20} className="text-primary" />
                    <p className="text-sm text-muted-foreground">
                      {language === "es" ? "Stack" : "Tech Stack"}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {Math.min(
                      3,
                      (language === "es"
                        ? project.technologiesEs
                        : project.technologiesEn
                      ).length
                    )}
                    + tecnologías
                  </p>
                </div>

                <div className="border-t border-border/30" />

                {/* External link button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/50 font-medium group"
                >
                  {language === "es" ? "Ver Proyecto" : "View Project"}
                  <ExternalLink
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  return (
    <LanguageProvider>
      <ProjectDetailContent params={params} />
    </LanguageProvider>
  );
}
