"use client";

import { useLanguage } from "@/contexts/language-context";
import Image from "next/image";
import { motion } from "framer-motion";

const partnersData = {
  es: {
    title: "Empresas que confían en nosotros",
    subtitle: "Más de 50+ empresas líderes en tecnología",
    partners: [
      { id: 1, name: "Jebbs Burgers", logo: "/partners/jebbs.webp" },
      { id: 2, name: "GNV Group", logo: "/partners/gnv.webp" },
      { id: 3, name: "iPhone Purple", logo: "/partners/purple.webp" },
      { id: 4, name: "Jebbs Burgers", logo: "/partners/jebbs.webp" },
      { id: 5, name: "GNV Group", logo: "/partners/gnv.webp" },
      { id: 6, name: "iPhone Purple", logo: "/partners/purple.webp" },
    ],
  },
  en: {
    title: "Trusted by leading enterprises",
    subtitle: "Over 50+ technology companies worldwide",
    partners: [
      { id: 1, name: "Jebbs Burgers", logo: "/partners/jebbs.webp" },
      { id: 2, name: "GNV Group", logo: "/partners/gnv.webp" },
      { id: 3, name: "iPhone Purple", logo: "/partners/purple.webp" },
      { id: 4, name: "Jebbs Burgers", logo: "/partners/jebbs.webp" },
      { id: 5, name: "GNV Group", logo: "/partners/gnv.webp" },
      { id: 6, name: "iPhone Purple", logo: "/partners/purple.webp" },
    ],
  },
};

export function Partners() {
  const { language } = useLanguage();
  const { title, subtitle, partners } = partnersData[language];
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section
      id="partners"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-[#111113]"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-3 text-balance">
            {title}
          </h2>
          <p style={{ color: "var(--ios-label-secondary)" }}>{subtitle}</p>
        </motion.div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-[#111113] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-[#111113] to-transparent z-10" />

          <motion.div
            className="flex gap-12"
            animate={{ x: [0, "-33.333%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="group shrink-0 flex items-center justify-center w-40 h-20 mix-blend-screen"
              >
                <Image
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  width={160}
                  height={80}
                  className="object-contain max-h-16 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
