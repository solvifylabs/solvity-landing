"use client";

import { useLanguage } from "@/contexts/language-context";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonialsData = {
  es: [
    {
      id: 1,
      name: "TechCorp",
      role: "CEO",
      quote:
        "Solvify Solutions transformó completamente nuestra infraestructura. Su equipo fue profesional, eficiente y siempre disponible. Altamente recomendados.",
      image: "T",
    },
    {
      id: 2,
      name: "CloudSync",
      role: "CTO",
      quote:
        "La consultoría de Solvify fue exactamente lo que necesitábamos. Mejoraron nuestros procesos DevOps en un 300%. Excelente ROI.",
      image: "C",
    },
    {
      id: 3,
      name: "DataStream",
      role: "Founder",
      quote:
        "Un socio de confianza que entiende nuestras necesidades. Su visión estratégica nos ayudó a escalar significativamente.",
      image: "D",
    },
    {
      id: 4,
      name: "SecureNet",
      role: "Security Lead",
      quote:
        "La implementación de seguridad fue impecable. Solvify Solutions tiene expertise de nivel internacional.",
      image: "S",
    },
    {
      id: 5,
      name: "InnovateAI",
      role: "Product Manager",
      quote:
        "Su solución de IA revolucionó nuestra plataforma. El equipo fue creativo y orientado a resultados.",
      image: "I",
    },
    {
      id: 6,
      name: "DevFlow",
      role: "Engineering Manager",
      quote:
        "Trabajar con Solvify fue una experiencia premium. Recomendamos sus servicios sin dudarlo.",
      image: "D",
    },
  ],
  en: [
    {
      id: 1,
      name: "TechCorp",
      role: "CEO",
      quote:
        "Solvify Solutions completely transformed our infrastructure. Their team was professional, efficient, and always available. Highly recommended.",
      image: "T",
    },
    {
      id: 2,
      name: "CloudSync",
      role: "CTO",
      quote:
        "Solvify's consulting was exactly what we needed. They improved our DevOps processes by 300%. Excellent ROI.",
      image: "C",
    },
    {
      id: 3,
      name: "DataStream",
      role: "Founder",
      quote:
        "A trusted partner that understands our needs. Their strategic vision helped us scale significantly.",
      image: "D",
    },
    {
      id: 4,
      name: "SecureNet",
      role: "Security Lead",
      quote:
        "The security implementation was flawless. Solvify Solutions has international-level expertise.",
      image: "S",
    },
    {
      id: 5,
      name: "InnovateAI",
      role: "Product Manager",
      quote:
        "Their AI solution revolutionized our platform. The team was creative and results-oriented.",
      image: "I",
    },
    {
      id: 6,
      name: "DevFlow",
      role: "Engineering Manager",
      quote:
        "Working with Solvify was a premium experience. We recommend their services without hesitation.",
      image: "D",
    },
  ],
};

export function Partners() {
  const { language, t } = useLanguage();
  const testimonials = testimonialsData[language];

  return (
    <motion.section
      id="testimonials"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent clip-path-polygon opacity-60" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-primary/15 to-transparent opacity-40" />
      </motion.div>

      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2 className="text-4xl md:text-5xl font-bold mb-4">
            {language === "es" ? "Testimonios" : "Testimonials"}
          </motion.h2>
          <motion.p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "es"
              ? "Descubre qué piensan nuestros clientes sobre trabajar con nosotros."
              : "Discover what our clients think about working with us."}
          </motion.p>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((testimonial, idx) => (
                <CarouselItem
                  key={testimonial.id}
                  className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    className="bg-background border border-border rounded-xl p-8 hover:border-primary transition-all duration-300 group flex flex-col h-full"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 30px rgba(0, 102, 255, 0.2)",
                    }}
                  >
                    <motion.div
                      className="mb-6 text-primary text-4xl opacity-40"
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 0.4, scale: 1 }}
                      viewport={{ once: true }}
                    >
                      "
                    </motion.div>

                    <motion.p className="text-foreground mb-6 flex-grow italic font-medium">
                      {testimonial.quote}
                    </motion.p>

                    <div className="flex items-center gap-4 pt-6 border-t border-border">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/50 rounded-full flex items-center justify-center flex-shrink-0"
                        whileHover={{ scale: 1.1 }}
                      >
                        <div className="text-lg font-bold text-primary">
                          {testimonial.image}
                        </div>
                      </motion.div>

                      <div>
                        <motion.h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {testimonial.name}
                        </motion.h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12" />
            <CarouselNext className="hidden md:flex -right-12" />
          </Carousel>
        </motion.div>
      </div>
    </motion.section>
  );
}
