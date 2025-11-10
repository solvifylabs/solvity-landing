"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-0 ">
        <div className="flex justify-between items-center h-16">
          <motion.div className="flex-shrink-0" whileHover={{ scale: 1.05 }}>
            <Link
              href="/"
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <Image
                src="/logo.png"
                alt="Solvify Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="text-xl font-bold hidden sm:inline">
                Solvify
              </span>
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {[
              { href: "#services", label: "nav.services" },
              { href: "#about", label: "nav.about" },
              { href: "#partners", label: "nav.partners" },
              { href: "#contact", label: "nav.contact" },
            ].map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="text-sm hover:text-primary transition relative group"
                whileHover={{ color: "#0066ff" }}
              >
                {t(item.label)}
                <motion.div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.div
              className="flex gap-2 bg-muted rounded-lg p-1"
              whileHover={{ scale: 1.05 }}
            >
              {["es", "en"].map((lang) => (
                <motion.button
                  key={lang}
                  onClick={() => setLanguage(lang as "es" | "en")}
                  className={`px-2 py-1 rounded text-xs font-medium transition ${
                    language === lang
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {lang.toUpperCase()}
                </motion.button>
              ))}
            </motion.div>
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden pb-4 space-y-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {[
                { href: "#services", label: "nav.services" },
                { href: "#about", label: "nav.about" },
                { href: "#partners", label: "nav.partners" },
                { href: "#contact", label: "nav.contact" },
              ].map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 hover:bg-muted rounded-lg transition"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  {t(item.label)}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
