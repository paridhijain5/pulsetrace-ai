"use client";

import { useEffect, useState } from "react";

const logs = [
  "[AI] Investigating authentication-service...",
  "[AI] Correlating deployment telemetry...",
  "[AI] Query latency spike identified...",
  "[AI] Detecting cascading timeout events...",
  "[AI] Root cause confirmed...",
  "[AI] Generating remediation strategy...",
  "[AI] Rollback recommendation prepared...",
  "[AI] Recovery confidence score: 92%",
];

export default function AITerminal() {
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setVisibleLogs((prev) => [
        ...prev,
        logs[index],
      ]);

      index++;

      if (index >= logs.length) {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="
      mt-6
      rounded-3xl
      border
      border-zinc-800
      bg-black
      p-6
      "
    >
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-emerald-500" />

        <span className="ml-4 text-zinc-500 text-sm">
          AI Runtime Console
        </span>
      </div>

      <div className="mt-6 space-y-3 font-mono text-sm">
        {visibleLogs.map((log, index) => (
          <div
            key={index}
            className="text-emerald-400 animate-in fade-in"
          >
            {log}
          </div>
        ))}

        <div className="flex items-center gap-2 text-emerald-500">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

          waiting...
        </div>
      </div>
    </div>
  );
}