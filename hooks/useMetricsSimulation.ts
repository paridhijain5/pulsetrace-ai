"use client";

import { useEffect, useState } from "react";

export function useMetricsSimulation() {
  const [metrics, setMetrics] = useState({
    requests: "1.3M",
    incidents: "01",
    response: "187ms",
    uptime: "99.94%",
    healthy: true,
  });

  useEffect(() => {
    const stages = [
      {
        requests: "1.4M",
        incidents: "03",
        response: "412ms",
        uptime: "99.82%",
        healthy: false,
      },

      {
        requests: "1.6M",
        incidents: "04",
        response: "587ms",
        uptime: "99.71%",
        healthy: false,
      },

      {
        requests: "1.2M",
        incidents: "01",
        response: "210ms",
        uptime: "99.91%",
        healthy: true,
      },

      {
        requests: "1.1M",
        incidents: "00",
        response: "162ms",
        uptime: "99.98%",
        healthy: true,
      },
    ];

    let index = 0;

    const interval = setInterval(() => {
      setMetrics(stages[index]);

      index++;

      if (index >= stages.length) {
        clearInterval(interval);
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return metrics;
}