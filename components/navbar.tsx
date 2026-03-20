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
      className="sticky top-0 z-50 border-b"
      style={{
        background: "rgba(13,13,15,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-0">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 hover:opacity-75 transition-opacity duration-150"
            >
              <Image
                src="/logo.png"
                alt="Solvify Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="text-xl font-semibold hidden sm:inline">
                Solvify
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {[
              { href: "#services", label: "nav.services" },
              { href: "#about", label: "nav.about" },
              { href: "#partners", label: "nav.partners" },
              { href: "#contact", label: "nav.contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors duration-150 hover:text-white"
                style={{ color: "var(--ios-label-secondary)" }}
              >
                {t(item.label)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* iOS segmented control */}
            <div
              className="flex gap-0.5 rounded-full p-0.5 border"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            >
              {(["es", "en"] as const).map((lang) => (
                <motion.button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 ${
                    language === lang
                      ? "bg-[#0a84ff] text-white"
                      : "text-white/50 hover:text-white"
                  }`}
                  whileTap={{ scale: 0.96 }}
                >
                  {lang.toUpperCase()}
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl transition-colors hover:bg-white/8"
              whileTap={{ scale: 0.96 }}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden pb-4 space-y-1"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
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
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-white/5 transition-colors"
                  style={{ color: "var(--ios-label-secondary)" }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onClick={() => setIsOpen(false)}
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
