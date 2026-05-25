"use client";

import { useState } from "react";

const stages = [
  {
    status: "Investigating",
    title: "Database latency spike detected",
    message:
      "PulseTrace detected elevated response times in auth-service.",
    severity: "High",
  },

  {
    status: "Analyzing",
    title: "Root cause analysis running",
    message:
      "Correlating deployment events with API latency metrics.",
    severity: "Medium",
  },

  {
    status: "Generating Fix",
    title: "Rollback strategy generated",
    message:
      "AI recommends reverting deployment v2.4.1.",
    severity: "Medium",
  },

  {
    status: "Resolved",
    title: "Services stabilized",
    message:
      "Latency normalized across all services.",
    severity: "Resolved",
  },
];

export function useIncidentSimulation() {
  const [index, setIndex] = useState(0);

  const [running, setRunning] = useState(false);

  const startSimulation = () => {
    if (running) return;

    setRunning(true);

    let current = 0;

    const interval = setInterval(() => {
      current++;

      if (current >= stages.length) {
        clearInterval(interval);
        setRunning(false);
        return;
      }

      setIndex(current);
    }, 2500);
  };

  return {
    incident: stages[index],
    running,
    startSimulation,
  };
}