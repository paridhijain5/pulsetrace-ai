"use client";

import AITerminal from "./AITerminal";

import { useState } from "react";

import RemediationModal from "./RemediationModal";

import { useIncidentSimulation } from "@/hooks/useIncidentSimulation";

export default function IncidentAssistant() {
  const {
    incident,
    running,
    startSimulation,
  } = useIncidentSimulation();

  const [open, setOpen] = useState(false);

  return (
    <div
      className="
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/80
      backdrop-blur-sm
      p-8
      h-full
      "
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-5xl font-bold text-white leading-tight">
            Incident Assistant
          </h3>

          <p className="mt-3 text-zinc-500 text-xl leading-relaxed">
            Autonomous incident investigation engine
          </p>
        </div>

        <div
          className="
          rounded-full
          border
          border-indigo-500/20
          bg-indigo-500/10
          px-5
          py-2
          text-sm
          text-indigo-300
          "
        >
          {incident.status}
        </div>
      </div>

      {/* Incident Card */}
      <div
        className="
        mt-8
        rounded-3xl
        border
        border-zinc-800
        bg-black
        p-8
        "
      >
        <h4 className="text-4xl font-bold text-white leading-tight">
          {incident.title}
        </h4>

        <p className="mt-5 text-zinc-400 text-xl leading-relaxed">
          {incident.message}
        </p>

        <div className="mt-6 flex items-center gap-4">
          <div
            className={`
              rounded-full
              px-4
              py-2
              text-sm
              font-medium

              ${
                incident.severity === "High"
                  ? "bg-red-500/10 text-red-400"
                  : incident.severity === "Medium"
                  ? "bg-yellow-500/10 text-yellow-300"
                  : incident.severity === "Resolved"
                  ? "bg-emerald-500/10 text-emerald-300"
                  : "bg-cyan-500/10 text-cyan-300"
              }
            `}
          >
            {incident.severity}
          </div>

          {running && (
            <div className="flex items-center gap-2 text-zinc-500">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

              AI workflow running
            </div>
          )}
        </div>
      </div>

      {/* AI Reasoning */}
      <div className="mt-6 rounded-3xl border border-zinc-800 bg-black p-8">
        <div className="flex items-center justify-between">
          <h4 className="text-2xl font-semibold text-white">
            AI Reasoning
          </h4>

          <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Confidence: 92%
          </div>
        </div>

        <p className="mt-5 text-zinc-400 text-lg leading-relaxed">
          PulseTrace identified anomalous database latency
          patterns originating from authentication-service
          after deployment v2.4.1.
        </p>
      </div>

      <AITerminal />
      
      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        <button
          onClick={() => {
            startSimulation();
            setOpen(true);
          }}
          className="
          rounded-2xl
          bg-indigo-500
          px-8
          py-5
          text-lg
          font-semibold
          text-white
          transition-all
          duration-300
          hover:bg-indigo-400
          hover:scale-[1.02]
          active:scale-[0.98]
          shadow-lg
          shadow-indigo-500/20
          "
        >
          {running ? "Running..." : "Generate Fix"}
        </button>

        <button
          className="
          rounded-2xl
          border
          border-zinc-700
          px-8
          py-5
          text-lg
          text-zinc-300
          transition-all
          duration-300
          hover:border-zinc-500
          hover:bg-zinc-800/50
          "
        >
          View Incident
        </button>
      </div>

      {/* Remediation Modal */}
      <RemediationModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}