"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.footer
      className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-card/30"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            {
              title: "Solvify",
              items: ["Transformando negocios con tecnología."],
            },
            {
              title: "Producto",
              items: ["Servicios", "Casos de Éxito", "Precios"],
            },
            {
              title: "Empresa",
              items: ["Nosotros", "Blog", "Carrera"],
            },
            {
              title: "Legal",
              items: ["Privacidad", "Términos", "Contacto"],
            },
          ].map((section, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              {idx === 0 ? (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <motion.div
                      className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                    >
                      <span className="text-primary-foreground font-bold">
                        S
                      </span>
                    </motion.div>
                    <span className="font-bold">{section.title}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {section.items[0]}
                  </p>
                </>
              ) : (
                <>
                  <h4 className="font-semibold mb-4">{section.title}</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {section.items.map((item) => (
                      <motion.li key={item} whileHover={{ x: 4 }}>
                        <Link
                          href="#"
                          className="hover:text-primary transition"
                        >
                          {item}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div>
            © {currentYear} Solvify Solutions. {t("footer.rights")}.
          </div>
          <motion.div
            className="flex gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <motion.a
                key={social}
                href="#"
                className="hover:text-primary transition"
                variants={itemVariants}
                whileHover={{ scale: 1.1, x: 2 }}
              >
                {social}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
