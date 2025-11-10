"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react"

const blogArticles = {
  es: [
    {
      id: 1,
      title: "Tendencias en IA para 2025",
      excerpt: "Descubre las tecnologías de inteligencia artificial que definirán el próximo año en la industria tech.",
      content: `La inteligencia artificial está transformando rápidamente el panorama tecnológico. En este artículo exploramos las tendencias más importantes que definirán 2025.

## Modelos de IA más Eficientes

Los modelos de IA están volviéndose más eficientes, requiriendo menos poder computacional. Esto abre nuevas oportunidades para startups y empresas medianas que anteriormente no podían acceder a estas tecnologías.

## IA Generativa en Producción

Las empresas están pasando de experimentar con IA generativa a implementarla en producción. Esto requiere nuevos enfoques en seguridad, privacidad y control de calidad.

## Personificación en Tiempo Real

La capacidad de personalizar experiencias de usuario en tiempo real sin necesidad de entrenar nuevos modelos será clave.

## Conclusión

2025 será el año donde la IA deja de ser una curiosidad para convertirse en una herramienta empresarial fundamental.`,
      author: "Juan García",
      date: "15 Nov 2024",
      category: "AI",
      readTime: "5 min",
      image: "/artificial-intelligence-trends.jpg",
    },
    {
      id: 2,
      title: "Cloud Computing: Guía Completa",
      excerpt: "Todo lo que necesitas saber sobre migración a la nube y sus beneficios para tu negocio.",
      content: `La migración a la nube es una de las decisiones más importantes que puede tomar una empresa moderna. Esta guía te ayudará a entender todos los aspectos.

## ¿Por qué migrar a la nube?

La nube ofrece escalabilidad, flexibilidad y reducción de costos operacionales. Estos beneficios son especialmente importantes en el contexto actual de transformación digital.

## Estrategias de Migración

Existen varios enfoques: lift-and-shift, replatforming, refactoring y repurchasing. Cada estrategia tiene sus propias ventajas y desventajas.

## Seguridad en la Nube

La seguridad es fundamental. Los proveedores de nube ofrecen herramientas robustas, pero también requieren una configuración adecuada.

## Monitoreo y Optimización

Una vez en la nube, es crucial monitorear el uso y optimizar costos continuamente.`,
      author: "María López",
      date: "12 Nov 2024",
      category: "Cloud",
      readTime: "8 min",
      image: "/cloud-computing-infrastructure.jpg",
    },
    {
      id: 3,
      title: "Seguridad en DevOps",
      excerpt: "Mejores prácticas para integrar seguridad en tu pipeline de DevOps sin comprometer velocidad.",
      content: `DevOps y seguridad pueden coexistir. De hecho, deben hacerlo. En este artículo explicamos cómo.

## Seguridad desde el Inicio

La seguridad debe considerarse desde el primer día del desarrollo, no como una adición posterior.

## Automatización de Escaneos

Implementar escaneos automatizados de seguridad en cada etapa del pipeline es fundamental.

## Gestión de Secretos

Los secretos como API keys y credenciales deben manejarse cuidadosamente en sistemas automatizados.

## Conclusión

DevSecOps no es solo una tendencia, es una necesidad en el desarrollo moderno.`,
      author: "Carlos Martínez",
      date: "10 Nov 2024",
      category: "DevOps",
      readTime: "6 min",
      image: "/devops-security-pipeline.jpg",
    },
  ],
  en: [
    {
      id: 1,
      title: "AI Trends for 2025",
      excerpt: "Discover the artificial intelligence technologies that will define next year in the tech industry.",
      content: `Artificial intelligence is rapidly transforming the technology landscape. In this article we explore the most important trends that will define 2025.

## More Efficient AI Models

AI models are becoming more efficient, requiring less computing power. This opens new opportunities for startups and mid-sized companies that previously couldn't access these technologies.

## Generative AI in Production

Companies are moving from experimenting with generative AI to implementing it in production. This requires new approaches to security, privacy, and quality control.

## Real-Time Personalization

The ability to personalize user experiences in real-time without needing to train new models will be key.

## Conclusion

2025 will be the year when AI stops being a curiosity to become a fundamental business tool.`,
      author: "John Smith",
      date: "Nov 15 2024",
      category: "AI",
      readTime: "5 min",
      image: "/artificial-intelligence-trends.jpg",
    },
    {
      id: 2,
      title: "Cloud Computing: Complete Guide",
      excerpt: "Everything you need to know about cloud migration and its benefits for your business.",
      content: `Cloud migration is one of the most important decisions a modern company can make. This guide will help you understand all aspects.

## Why Migrate to the Cloud?

The cloud offers scalability, flexibility, and reduced operational costs. These benefits are especially important in the context of digital transformation.

## Migration Strategies

There are several approaches: lift-and-shift, replatforming, refactoring, and repurchasing. Each strategy has its own advantages and disadvantages.

## Cloud Security

Security is fundamental. Cloud providers offer robust tools, but they also require proper configuration.

## Monitoring and Optimization

Once in the cloud, it's crucial to continuously monitor usage and optimize costs.`,
      author: "Emily Johnson",
      date: "Nov 12 2024",
      category: "Cloud",
      readTime: "8 min",
      image: "/cloud-computing-infrastructure.jpg",
    },
    {
      id: 3,
      title: "Security in DevOps",
      excerpt: "Best practices to integrate security in your DevOps pipeline without compromising speed.",
      content: `DevOps and security can coexist. In fact, they must. In this article we explain how.

## Security from Day One

Security should be considered from day one of development, not as a later addition.

## Automated Security Scanning

Implementing automated security scans at each stage of the pipeline is fundamental.

## Secrets Management

Secrets like API keys and credentials must be handled carefully in automated systems.

## Conclusion

DevSecOps is not just a trend, it's a necessity in modern development.`,
      author: "Michael Brown",
      date: "Nov 10 2024",
      category: "DevOps",
      readTime: "6 min",
      image: "/devops-security-pipeline.jpg",
    },
  ],
}

export default function BlogDetailPage() {
  const { language } = useLanguage()
  const params = useParams()
  const id = Number.parseInt(params.id as string)

  const articles = blogArticles[language as "es" | "en"]
  const article = articles.find((a) => a.id === id)
  const relatedArticles = articles.filter((a) => a.id !== id).slice(0, 3)

  if (!article) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <motion.div className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-4">
            {language === "es" ? "Artículo no encontrado" : "Article not found"}
          </h1>
          <Link href="/#blog" className="text-primary hover:underline">
            {language === "es" ? "Volver al blog" : "Back to blog"}
          </Link>
        </motion.div>
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <motion.div
        className="relative h-96 sm:h-[500px] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        {/* Back Button */}
        <motion.div
          className="absolute top-6 left-6 z-10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-background/80 hover:bg-background transition-colors border border-border"
          >
            <ArrowLeft size={18} />
            <span>{language === "es" ? "Volver" : "Back"}</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
          {/* Title */}
          <motion.div variants={itemVariants}>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-semibold">
                {article.category}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">{article.title}</h1>

            {/* Meta Information */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-border text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{article.readTime}</span>
              </div>
            </div>
          </motion.div>

          {/* Article Content */}
          <motion.div variants={itemVariants} className="prose prose-invert max-w-none space-y-6 text-foreground">
            {article.content.split("\n\n").map((paragraph, idx) => (
              <div key={idx}>
                {paragraph.startsWith("##") ? (
                  <h2 className="text-2xl font-bold mt-8 mb-4 text-foreground">{paragraph.replace("## ", "")}</h2>
                ) : (
                  <p className="text-lg leading-relaxed text-muted-foreground">{paragraph}</p>
                )}
              </div>
            ))}
          </motion.div>

          {/* Share Section */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 pt-8 border-t border-border">
            <span className="font-semibold flex items-center gap-2">
              <Share2 size={18} />
              {language === "es" ? "Compartir:" : "Share:"}
            </span>
            <div className="flex gap-3">
              {[
                { label: "Twitter", color: "bg-blue-400" },
                { label: "LinkedIn", color: "bg-blue-600" },
                { label: "Facebook", color: "bg-blue-700" },
              ].map((social) => (
                <motion.button
                  key={social.label}
                  className={`${social.color} text-white p-2 rounded-lg transition-all`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.label.charAt(0)}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <motion.div variants={itemVariants} className="pt-12 border-t border-border">
              <h2 className="text-2xl font-bold mb-8">
                {language === "es" ? "Artículos Relacionados" : "Related Articles"}
              </h2>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {relatedArticles.map((relatedArticle) => (
                  <motion.div key={relatedArticle.id} variants={itemVariants} whileHover={{ y: -5 }}>
                    <Link href={`/blog/${relatedArticle.id}`}>
                      <motion.div className="group cursor-pointer">
                        <div className="relative overflow-hidden rounded-lg mb-4 h-48">
                          <img
                            src={relatedArticle.image || "/placeholder.svg"}
                            alt={relatedArticle.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors mb-2">
                          {relatedArticle.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{relatedArticle.excerpt}</p>
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
