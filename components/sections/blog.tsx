"use client";

import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";

const blogPosts = {
  es: [
    {
      id: 1,
      title: "Tendencias en IA para 2025",
      excerpt:
        "Descubre las tecnologías de inteligencia artificial que definirán el próximo año en la industria tech.",
      author: "Juan García",
      date: "15 Nov 2024",
      category: "AI",
      readTime: "5 min",
      image: "/artificial-intelligence-trends.jpg",
    },
    {
      id: 2,
      title: "Cloud Computing: Guía Completa",
      excerpt:
        "Todo lo que necesitas saber sobre migración a la nube y sus beneficios para tu negocio.",
      author: "María López",
      date: "12 Nov 2024",
      category: "Cloud",
      readTime: "8 min",
      image: "/cloud-computing-infrastructure.jpg",
    },
    {
      id: 3,
      title: "Seguridad en DevOps",
      excerpt:
        "Mejores prácticas para integrar seguridad en tu pipeline de DevOps sin comprometer velocidad.",
      author: "Carlos Martínez",
      date: "10 Nov 2024",
      category: "DevOps",
      readTime: "6 min",
      image: "/devops-security-pipeline.jpg",
    },
    {
      id: 4,
      title: "Transformación Digital en Empresas",
      excerpt:
        "Estrategias probadas para implementar una transformación digital exitosa en organizaciones grandes.",
      author: "Ana Rodríguez",
      date: "8 Nov 2024",
      category: "Estrategia",
      readTime: "7 min",
      image: "/digital-transformation-business.jpg",
    },
    {
      id: 5,
      title: "API REST: Mejores Prácticas",
      excerpt:
        "Construye APIs robustas y escalables siguiendo los estándares de la industria.",
      author: "David Sánchez",
      date: "5 Nov 2024",
      category: "Desarrollo",
      readTime: "9 min",
      image: "/rest-api-development.jpg",
    },
    {
      id: 6,
      title: "Machine Learning en Producción",
      excerpt:
        "Desafíos y soluciones para llevar modelos de ML a producción de manera efectiva.",
      author: "Laura Gómez",
      date: "2 Nov 2024",
      category: "ML",
      readTime: "10 min",
      image: "/machine-learning-production.jpg",
    },
  ],
  en: [
    {
      id: 1,
      title: "AI Trends for 2025",
      excerpt:
        "Discover the artificial intelligence technologies that will define next year in the tech industry.",
      author: "John Smith",
      date: "Nov 15 2024",
      category: "AI",
      readTime: "5 min",
      image: "/artificial-intelligence-trends.jpg",
    },
    {
      id: 2,
      title: "Cloud Computing: Complete Guide",
      excerpt:
        "Everything you need to know about cloud migration and its benefits for your business.",
      author: "Emily Johnson",
      date: "Nov 12 2024",
      category: "Cloud",
      readTime: "8 min",
      image: "/cloud-computing-infrastructure.jpg",
    },
    {
      id: 3,
      title: "Security in DevOps",
      excerpt:
        "Best practices to integrate security in your DevOps pipeline without compromising speed.",
      author: "Michael Brown",
      date: "Nov 10 2024",
      category: "DevOps",
      readTime: "6 min",
      image: "/devops-security-pipeline.jpg",
    },
    {
      id: 4,
      title: "Digital Transformation in Enterprises",
      excerpt:
        "Proven strategies to implement successful digital transformation in large organizations.",
      author: "Sarah Anderson",
      date: "Nov 8 2024",
      category: "Strategy",
      readTime: "7 min",
      image: "/digital-transformation-business.jpg",
    },
    {
      id: 5,
      title: "REST API: Best Practices",
      excerpt: "Build robust and scalable APIs following industry standards.",
      author: "David Wilson",
      date: "Nov 5 2024",
      category: "Development",
      readTime: "9 min",
      image: "/rest-api-development.jpg",
    },
    {
      id: 6,
      title: "Machine Learning in Production",
      excerpt:
        "Challenges and solutions to bring ML models to production effectively.",
      author: "Lisa Taylor",
      date: "Nov 2 2024",
      category: "ML",
      readTime: "10 min",
      image: "/machine-learning-production.jpg",
    },
  ],
};

export function Blog() {
  const { language } = useLanguage();
  const posts = blogPosts[language as "es" | "en"];

  return (
    <section
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/30 relative overflow-hidden"
      id="blog"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <span className="text-sm font-semibold text-primary">
              {language === "es" ? "Blog" : "Blog"}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">
            {language === "es" ? "Insights Tecnológicos" : "Tech Insights"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "es"
              ? "Mantente actualizado con los últimos artículos sobre tecnología, desarrollo y transformación digital."
              : "Stay updated with the latest articles on technology, development, and digital transformation."}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <motion.article
                className="group bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 animate-slide-in-up flex flex-col h-full cursor-pointer"
                style={{ animationDelay: `${idx * 0.1}s` }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 10px 30px rgba(0, 102, 255, 0.15)",
                }}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48 bg-muted">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-border text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {post.author}
                    </div>
                    <div>{post.readTime}</div>
                  </div>

                  {/* CTA */}
                  <div className="mt-4 inline-flex items-center gap-2 text-primary group-hover:gap-3 transition-all text-sm font-medium">
                    <span>{language === "es" ? "Leer más" : "Read more"}</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-primary text-primary hover:bg-primary/10 transition-all font-medium"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {language === "es"
              ? "Ver todos los artículos"
              : "View all articles"}
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
