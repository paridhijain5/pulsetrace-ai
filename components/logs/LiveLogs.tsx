"use client";

import { useLiveLogs } from "@/hooks/useLiveLogs";

export default function LiveLogs() {
  const logs = useLiveLogs();

  return (
    <div
      className="
      h-[640px]
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/80
      backdrop-blur-sm
      p-8
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-3xl font-semibold text-white">
            Live System Logs
          </h3>

          <p className="mt-2 text-zinc-500 text-lg">
            Real-time observability event stream
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />

          <span className="text-sm text-zinc-400">
            Streaming
          </span>
        </div>
      </div>

      {/* Logs */}
      <div className="mt-8 space-y-4 h-[500px] overflow-y-auto pr-2">
        {logs.map((log, index) => (
          <div
            key={index}
            className="
            rounded-2xl
            border
            border-zinc-800
            bg-zinc-950
            px-5
            py-4
            text-base
            text-zinc-300
            transition-all
            duration-300
            hover:border-zinc-700
            hover:bg-zinc-900
            animate-in
            fade-in
            slide-in-from-top-2
            "
          >
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}