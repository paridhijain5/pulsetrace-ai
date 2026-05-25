export const incidentStates = [
  {
    title: "Database latency spike detected",
    severity: "High",
    status: "Investigating",
    message:
      "PulseTrace detected elevated response times in auth-service.",
  },

  {
    title: "Root cause isolated",
    severity: "Medium",
    status: "Analyzing",
    message:
      "Deployment v2.4.1 introduced inefficient database queries.",
  },

  {
    title: "Recovery workflow applied",
    severity: "Low",
    status: "Mitigated",
    message:
      "Rollback initiated and traffic rerouted successfully.",
  },

  {
    title: "System stabilized",
    severity: "Resolved",
    status: "Resolved",
    message:
      "Incident resolved. Services operating normally.",
  },
];