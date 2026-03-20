"use client";

import { useLanguage } from "@/contexts/language-context";
import { Mail, Phone } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, subject, message }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-[#1c1c1e] border border-white/8 text-white placeholder:text-white/30 focus:border-[#0a84ff] focus:ring-1 focus:ring-[#0a84ff]/30 focus:outline-none transition-colors duration-150";

  return (
    <motion.section
      id="contact"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >


      <div className="container mx-auto relative">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
              {t("contact.title")}
            </h2>
            <p
              className="text-lg mb-12 leading-relaxed"
              style={{ color: "var(--ios-label-secondary)" }}
            >
              {t("contact.description")}
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "contact.email",
                  value: "sales@solvify.com",
                  href: "mailto:sales@solvify.com",
                },
                {
                  icon: Phone,
                  label: "contact.phone",
                  value: "+54 9 1234-567890",
                  href: "tel:+5491234567890",
                },
              ].map((item, idx) => (
                <motion.div key={idx} className="flex gap-4" variants={itemVariants}>
                  <div className="w-11 h-11 rounded-xl bg-[#0a84ff]/15 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#0a84ff]" />
                  </div>
                  <div>
                    <div className="font-medium text-sm mb-1">{t(item.label)}</div>
                    <motion.a
                      href={item.href}
                      className="text-sm transition-colors duration-150 hover:text-[#0a84ff]"
                      style={{ color: "var(--ios-label-secondary)" }}
                      whileHover={{ x: 3 }}
                    >
                      {item.value}
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.form className="space-y-4" variants={itemVariants} onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={t("contact.name")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={inputClass}
              />
              <input
                type="email"
                placeholder={t("contact.email")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={t("contact.company")}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder={t("contact.subject")}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className={inputClass}
              />
            </div>
            <textarea
              placeholder={t("contact.message")}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className={`${inputClass} resize-none`}
            />

            {status === "success" && (
              <p className="text-sm text-green-400">{t("contact.success")}</p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">{t("contact.error")}</p>
            )}

            <motion.button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-[#0a84ff] text-white py-3 rounded-xl hover:bg-[#0a84ff]/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={status !== "loading" ? { scale: 1.02 } : {}}
              whileTap={status !== "loading" ? { scale: 0.97 } : {}}
            >
              {status === "loading" ? t("contact.sending") : t("contact.send")}
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </motion.section>
  );
}
