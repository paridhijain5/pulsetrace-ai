"use client";

import { useEffect, useState } from "react";

const initialLogs = [
  "[INFO] API gateway healthy",
  "[INFO] Payment service latency: 142ms",
  "[WARNING] Elevated traffic detected",
  "[ERROR] Database timeout in auth-service",
];

const rotatingLogs = [
  "[INFO] Kubernetes node synced",
  "[INFO] Incident memory updated",
  "[WARNING] Latency spike detected",
  "[INFO] Monitoring pipeline healthy",
  "[ERROR] API timeout threshold exceeded",
  "[INFO] Root cause analysis completed",
  "[INFO] Service recovery detected",
];

export function useLiveLogs() {
  const [logs, setLogs] = useState(initialLogs);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomLog =
        rotatingLogs[
          Math.floor(Math.random() * rotatingLogs.length)
        ];

      setLogs((prev) => [randomLog, ...prev.slice(0, 5)]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return logs;
}