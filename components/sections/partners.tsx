"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const testimonials = testimonialsData[language];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex(
        (prev) => (prev + 1) % (testimonials.length - itemsPerView + 1)
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlay, itemsPerView, testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex(
      (prev) => (prev + 1) % (testimonials.length - itemsPerView + 1)
    );
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + (testimonials.length - itemsPerView + 1)) %
        (testimonials.length - itemsPerView + 1)
    );
    setIsAutoPlay(false);
  };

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
          className="relative carousel-drag-hint"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-out"
              animate={{ x: `-${currentIndex * (100 / itemsPerView)}%` }}
            >
              {testimonials.map((testimonial, idx) => (
                <motion.div
                  key={testimonial.id}
                  className={`shrink-0 px-4 ${
                    itemsPerView === 1
                      ? "w-full"
                      : itemsPerView === 2
                      ? "w-1/2"
                      : "w-1/3"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="bg-background border border-border rounded-xl p-8 hover:border-primary transition-colors duration-300 group flex flex-col h-full"
                    onMouseEnter={() => setIsAutoPlay(false)}
                    onMouseLeave={() => setIsAutoPlay(true)}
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
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.button
            onClick={prevSlide}
            className="absolute -left-4 md:left-0 top-1/2 -translate-y-1/2 z-10 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full transition-all active:scale-95"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <motion.button
            onClick={nextSlide}
            className="absolute -right-4 md:right-0 top-1/2 -translate-y-1/2 z-10 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full transition-all active:scale-95"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </motion.button>

          <motion.div
            className="flex justify-center gap-2 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {Array.from({ length: testimonials.length - itemsPerView + 1 }).map(
              (_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsAutoPlay(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 w-2 hover:bg-muted-foreground/50"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              )
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
