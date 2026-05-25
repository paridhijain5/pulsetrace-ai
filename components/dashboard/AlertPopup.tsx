"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function AlertPopup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2 }}

      className="
      fixed
      bottom-8
      right-8
      z-50
      rounded-2xl
      border
      border-red-500/20
      bg-zinc-900/95
      p-5
      shadow-2xl
      backdrop-blur-xl
      "
    >
      <div className="flex items-start gap-4">
        <div className="rounded-xl bg-red-500/10 p-3">
          <AlertTriangle className="text-red-400" />
        </div>

        <div>
          <h4 className="text-lg font-semibold text-white">
            AI detected anomaly
          </h4>

          <p className="mt-1 text-sm text-zinc-400">
            Authentication latency spike identified.
          </p>
        </div>
      </div>
    </motion.div>
  );
}