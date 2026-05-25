const incidents = [
  {
    title: "Database latency spike detected",
    severity: "High",
    time: "2 mins ago",
  },
  {
    title: "Authentication timeout cluster",
    severity: "Medium",
    time: "5 mins ago",
  },
  {
    title: "Payment API recovered",
    severity: "Resolved",
    time: "12 mins ago",
  },
];

export default function IncidentFeed() {
  return (
    <div
      className="
      h-[520px]
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/80
      backdrop-blur-sm
      p-8
      overflow-hidden
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-3xl font-semibold text-white">
            Incident Feed
          </h3>

          <p className="mt-2 text-zinc-500 text-lg">
            Recent anomaly detection events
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
          3 Active
        </div>
      </div>

      {/* Feed List */}
      <div className="mt-8 space-y-5">
        {incidents.map((incident) => (
          <div
            key={incident.title}
            className="
            rounded-2xl
            border
            border-zinc-800
            bg-zinc-950
            p-5
            transition-all
            duration-300
            hover:border-zinc-700
            hover:bg-zinc-900
            "
          >
            <div className="flex items-start justify-between gap-4">
              <h4 className="text-lg font-semibold leading-snug text-white">
                {incident.title}
              </h4>

              <span
                className={`
                  whitespace-nowrap
                  rounded-full
                  px-3
                  py-1
                  text-sm
                  ${
                    incident.severity === "High"
                      ? "bg-red-500/10 text-red-400"
                      : incident.severity === "Medium"
                      ? "bg-yellow-500/10 text-yellow-300"
                      : "bg-emerald-500/10 text-emerald-300"
                  }
                `}
              >
                {incident.severity}
              </span>
            </div>

            <p className="mt-4 text-sm text-zinc-500">
              {incident.time}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}