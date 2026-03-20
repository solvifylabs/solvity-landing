"use client";

import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="border-t py-12 px-4 sm:px-6 lg:px-8 bg-[#0d0d0f]"
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {[
            { title: "Solvify", items: ["Transformando negocios con tecnología."] },
            { title: "Producto", items: ["Servicios", "Casos de Éxito", "Precios"] },
            { title: "Empresa", items: ["Nosotros", "Blog", "Carrera"] },
            { title: "Legal", items: ["Privacidad", "Términos", "Contacto"] },
          ].map((section, idx) => (
            <div key={idx}>
              {idx === 0 ? (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <Image
                      src="/logo.png"
                      alt="Solvify Logo"
                      width={32}
                      height={32}
                      className="w-8 h-8"
                    />
                    <span className="font-semibold">{section.title}</span>
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: "var(--ios-label-secondary)" }}
                  >
                    {section.items[0]}
                  </p>
                </>
              ) : (
                <>
                  <h4 className="font-medium mb-4 text-sm">{section.title}</h4>
                  <ul className="space-y-2 text-sm">
                    {section.items.map((item) => (
                      <motion.li key={item} whileHover={{ x: 4 }}>
                        <Link
                          href="#"
                          className="transition-colors duration-150 hover:text-white"
                          style={{ color: "var(--ios-label-secondary)" }}
                        >
                          {item}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>

        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm"
          style={{
            borderColor: "rgba(255,255,255,0.08)",
            color: "var(--ios-label-secondary)",
          }}
        >
          <div>
            © {currentYear} Solvify Solutions. {t("footer.rights")}.
          </div>
          <div className="flex gap-6">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <motion.a
                key={social}
                href="#"
                className="transition-colors duration-150 hover:text-white"
                style={{ color: "var(--ios-label-secondary)" }}
                whileHover={{ x: 2 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
