"use client";

import { useEffect, useState } from "react";

export function useMetrics() {
  const [metrics, setMetrics] = useState({
    requests: 1200000,
    incidents: 3,
    response: 184,
    uptime: 99.98,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        requests: prev.requests + Math.floor(Math.random() * 4000),

        incidents:
          Math.random() > 0.8
            ? prev.incidents + 1
            : Math.max(1, prev.incidents - 1),

        response:
          170 + Math.floor(Math.random() * 40),

        uptime:
          Number((99.90 + Math.random() * 0.09).toFixed(2)),
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return metrics;
}