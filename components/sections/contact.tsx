"use client";

import { useLanguage } from "@/contexts/language-context";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-card/50 to-background relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto relative z-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <motion.h2 className="text-3xl sm:text-4xl font-bold mb-6">
              {t("contact.title")}
            </motion.h2>
            <motion.p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              {t("contact.description")}
            </motion.p>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "contact.email",
                  value: "hello@solvify.com",
                  href: "mailto:hello@solvify.com",
                },
                {
                  icon: Phone,
                  label: "contact.phone",
                  value: "+54 9 1234-567890",
                  href: "tel:+5491234567890",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex gap-4"
                  variants={itemVariants}
                >
                  <motion.div
                    className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <item.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <div>
                    <div className="font-semibold mb-1">{t(item.label)}</div>
                    <motion.a
                      href={item.href}
                      className="text-muted-foreground hover:text-primary transition"
                      whileHover={{ x: 4 }}
                    >
                      {item.value}
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.form className="space-y-4" variants={itemVariants}>
            {[
              { type: "text", placeholder: "Tu Nombre" },
              { type: "email", placeholder: t("contact.email") },
            ].map((field, idx) => (
              <motion.input
                key={idx}
                type={field.type}
                placeholder={field.placeholder}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
                whileHover={{ borderColor: "rgba(0, 102, 255, 0.5)" }}
                whileFocus={{ scale: 1.02 }}
              />
            ))}
            <motion.textarea
              placeholder={t("contact.message")}
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition resize-none"
              whileHover={{ borderColor: "rgba(0, 102, 255, 0.5)" }}
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition font-medium"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 10px 25px rgba(0, 102, 255, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              {t("contact.send")}
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </motion.section>
  );
}
