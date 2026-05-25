"use client";

import { motion } from "framer-motion";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
}

export default function MetricCard({
  title,
  value,
  change,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}

      whileHover={{
        y: -5,
        scale: 1.02,
      }}

      className="
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/80
      backdrop-blur-sm
      p-8
      transition-all
      duration-300
      hover:border-cyan-500/20
      hover:shadow-[0_0_40px_rgba(34,211,238,0.08)]
      "
    >
      <p className="text-zinc-500 text-lg">
        {title}
      </p>

      <h2 className="mt-6 text-5xl font-bold tracking-tight text-white">
        {value}
      </h2>

      <p className="mt-4 text-cyan-400 text-2xl">
        {change}
      </p>
    </motion.div>
  );
}