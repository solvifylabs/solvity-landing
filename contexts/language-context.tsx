"use client";

import type React from "react";
import { createContext, useContext, useState } from "react";

type Language = "es" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const translations = {
  es: {
    "nav.services": "Servicios",
    "nav.about": "Nosotros",
    "nav.partners": "Partners",
    "nav.contact": "Contacto",
    "hero.title": "Creamos Excelencia Digital.",
    "hero.subtitle":
      "Soluciones tecnológicas avanzadas para transformar tu negocio.",
    "hero.cta": "Comienza ahora",
    "hero.learn_more": "Aprender Más",
    "hero.projects": "Proyectos Completados",
    "hero.clients": "Clientes Activos",
    "hero.years": "Años Experiencia",
    "hero.satisfaction": "Satisfacción",
    "hero.scroll": "Desplázate",
    "whatwedo.title": "Qué Hacemos",
    "whatwedo.description":
      "En Solvify Solutions, combinamos expertise técnico con pensamiento estratégico para crear soluciones digitales que impulsan el crecimiento de tu empresa.",
    "services.title": "Nuestros Servicios",
    "services.consulting": "Consultoría Tecnológica",
    "services.consulting.desc":
      "Asesoría integral en transformación digital y arquitectura de sistemas.",
    "services.development": "Desarrollo de Software",
    "services.development.desc":
      "Aplicaciones personalizadas con tecnologías de última generación.",
    "services.cloud": "Soluciones Cloud",
    "services.cloud.desc": "Infraestructura escalable y segura en la nube.",
    "services.ai": "Inteligencia Artificial",
    "services.ai.desc":
      "Soluciones de IA y machine learning para optimizar procesos.",
    "services.devops": "DevOps & Infraestructura",
    "services.devops.desc":
      "Automatización y monitoreo de sistemas en producción.",
    "services.security": "Seguridad Informática",
    "services.security.desc": "Protección integral de datos y ciberseguridad.",
    "partners.title": "Nuestros Partners",
    "partners.description":
      "Trabajamos con las mejores empresas del sector para brindarte soluciones de excelencia.",
    "contact.title": "Ponte en Contacto",
    "contact.description":
      "Estamos listos para ayudarte. Contacta con nosotros hoy mismo.",
    "contact.email": "Correo Electrónico",
    "contact.phone": "Teléfono",
    "contact.message": "Mensaje",
    "contact.name": "Tu Nombre",
    "contact.company": "Empresa (opcional)",
    "contact.subject": "Asunto",
    "contact.send": "Enviar",
    "contact.sending": "Enviando...",
    "contact.success": "¡Mensaje enviado! Te responderemos pronto.",
    "contact.error": "Hubo un error al enviar. Intenta de nuevo.",
    "footer.rights": "Todos los derechos reservados",
    "blog.detail.published": "Publicado",
    "blog.detail.author": "Autor",
    "blog.detail.reading_time": "Tiempo de lectura",
    "blog.detail.share": "Compartir",
    "blog.detail.back": "Volver a Blog",
    "blog.detail.related": "Artículos Relacionados",
    "testimonials.title": "Testimonios",
    "testimonials.description":
      "Descubre qué piensan nuestros clientes sobre trabajar con nosotros.",
    "common.learn_more": "Saber más",
  },
  en: {
    "nav.services": "Services",
    "nav.about": "About Us",
    "nav.partners": "Partners",
    "nav.contact": "Contact",
    "hero.title": "Crafting Digital Excellence.",
    "hero.subtitle":
      "Advanced technology solutions to transform your business.",
    "hero.cta": "Get Started",
    "hero.learn_more": "Learn More",
    "hero.projects": "Projects Completed",
    "hero.clients": "Active Clients",
    "hero.years": "Years Experience",
    "hero.satisfaction": "Satisfaction",
    "hero.scroll": "Scroll",
    "whatwedo.title": "What We Do",
    "whatwedo.description":
      "At Solvify Solutions, we combine technical expertise with strategic thinking to create digital solutions that drive your company's growth.",
    "services.title": "Our Services",
    "services.consulting": "Tech Consulting",
    "services.consulting.desc":
      "Comprehensive advice on digital transformation and system architecture.",
    "services.development": "Software Development",
    "services.development.desc":
      "Custom applications with cutting-edge technologies.",
    "services.cloud": "Cloud Solutions",
    "services.cloud.desc": "Scalable and secure cloud infrastructure.",
    "services.ai": "Artificial Intelligence",
    "services.ai.desc":
      "AI and machine learning solutions to optimize processes.",
    "services.devops": "DevOps & Infrastructure",
    "services.devops.desc": "Automation and monitoring of production systems.",
    "services.security": "Cybersecurity",
    "services.security.desc":
      "Comprehensive data protection and cybersecurity.",
    "partners.title": "Our Partners",
    "partners.description":
      "We work with the best companies in the industry to provide you with excellent solutions.",
    "contact.title": "Get In Touch",
    "contact.description": "We are ready to help you. Contact us today.",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.message": "Message",
    "contact.name": "Your Name",
    "contact.company": "Company (optional)",
    "contact.subject": "Subject",
    "contact.send": "Send",
    "contact.sending": "Sending...",
    "contact.success": "Message sent! We'll get back to you soon.",
    "contact.error": "Something went wrong. Please try again.",
    "footer.rights": "All rights reserved",
    "blog.detail.published": "Published",
    "blog.detail.author": "Author",
    "blog.detail.reading_time": "Reading time",
    "blog.detail.share": "Share",
    "blog.detail.back": "Back to Blog",
    "blog.detail.related": "Related Articles",
    "testimonials.title": "Testimonials",
    "testimonials.description":
      "Discover what our clients think about working with us.",
    "common.learn_more": "Learn more",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");

  const t = (key: string): string => {
    return (
      translations[language][key as keyof (typeof translations)["es"]] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
