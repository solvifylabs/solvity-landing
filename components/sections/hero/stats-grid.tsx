"use client";

import { motion } from "framer-motion";

export function StatsGrid({
  stats,
}: {
  stats: Array<{ value: string; label: string }>;
}) {
  return (
    <motion.div
      className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 max-w-3xl mx-auto"
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          className="p-4 rounded-lg bg-card/50 border border-border hover:border-primary/50 hover:bg-card transition-all backdrop-blur-sm"
          whileHover={{ y: -5 }}
        >
          <div className="text-2xl font-bold text-[#0066ff]">{stat.value}</div>
          <div className="text-xs text-muted-foreground">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
