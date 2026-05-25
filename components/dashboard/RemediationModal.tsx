"use client";

import { motion } from "framer-motion";

import {
  ShieldCheck,
  AlertTriangle,
  Database,
  Loader2,
} from "lucide-react";

import { useEffect, useState } from "react";

interface RemediationModalProps {
  open: boolean;
  onClose: () => void;
}

const stages = [
  "Analyzing telemetry...",
  "Correlating incident signals...",
  "Detecting deployment regressions...",
  "Root cause identified...",
  "Generating rollback strategy...",
  "Recovery plan ready",
];

export default function RemediationModal({
  open,
  onClose,
}: RemediationModalProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!open) return;

    setStep(0);

    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= stages.length - 1) {
          clearInterval(interval);
          return prev;
        }

        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [open]);

  if (!open) return null;

  const completed =
    step === stages.length - 1;

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/70
      backdrop-blur-md
      p-6
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 20,
        }}

        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}

        className="
        w-full
        max-w-4xl
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-950
        p-10
        shadow-2xl
        "
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-4xl font-bold text-white">
              Autonomous AI Remediation
            </h2>

            <p className="mt-3 text-lg text-zinc-500">
              Incident analysis and recovery orchestration
            </p>
          </div>

          <button
            onClick={onClose}
            className="
            rounded-2xl
            border
            border-zinc-800
            px-5
            py-3
            text-zinc-400
            hover:bg-zinc-900
            "
          >
            Close
          </button>
        </div>

        {/* Live Processing */}
        <div
          className="
          mt-8
          rounded-3xl
          border
          border-cyan-500/20
          bg-cyan-500/10
          p-8
          "
        >
          <div className="flex items-center gap-4">
            {!completed ? (
              <Loader2
                className="
                animate-spin
                text-cyan-400
                "
                size={34}
              />
            ) : (
              <ShieldCheck
                className="text-emerald-400"
                size={34}
              />
            )}

            <div>
              <h3 className="text-2xl font-semibold text-white">
                {stages[step]}
              </h3>

              <p className="mt-2 text-zinc-400">
                AI remediation engine processing
                real-time infrastructure telemetry
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-10 space-y-4">
          {stages.map((stage, index) => (
            <div
              key={stage}
              className={`
                rounded-2xl
                border
                p-5
                transition-all
                duration-500

                ${
                  index <= step
                    ? "border-emerald-500/20 bg-emerald-500/10"
                    : "border-zinc-800 bg-zinc-900"
                }
              `}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`
                    h-3
                    w-3
                    rounded-full

                    ${
                      index <= step
                        ? "bg-emerald-400"
                        : "bg-zinc-700"
                    }
                  `}
                />

                <p
                  className={`
                    text-lg

                    ${
                      index <= step
                        ? "text-white"
                        : "text-zinc-500"
                    }
                  `}
                >
                  {stage}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Final Result */}
        {completed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            className="
            mt-10
            grid
            grid-cols-2
            gap-6
            "
          >
            {/* Root Cause */}
            <div
              className="
              rounded-3xl
              border
              border-red-500/20
              bg-red-500/10
              p-6
              "
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="text-red-400" />

                <h4 className="text-xl font-semibold text-white">
                  Root Cause
                </h4>
              </div>

              <p className="mt-4 text-zinc-300 leading-relaxed">
                Authentication-service deployment v2.4.1
                introduced inefficient SQL query execution,
                causing cascading timeout failures.
              </p>
            </div>

            {/* Impact */}
            <div
              className="
              rounded-3xl
              border
              border-cyan-500/20
              bg-cyan-500/10
              p-6
              "
            >
              <div className="flex items-center gap-3">
                <Database className="text-cyan-400" />

                <h4 className="text-xl font-semibold text-white">
                  Impacted Services
                </h4>
              </div>

              <div className="mt-4 space-y-2 text-zinc-300">
                <p>• auth-service</p>
                <p>• payments-api</p>
                <p>• gateway-service</p>
                <p>• session-db</p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}