const timeline = [
  "12:31 — Latency spike detected",
  "12:32 — Incident cluster generated",
  "12:33 — Root cause analysis started",
  "12:34 — AI mitigation workflow initiated",
  "12:35 — Rollback deployed",
  "12:36 — Services stabilized",
];

export default function IncidentTimeline() {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-sm p-8">
      <h3 className="text-2xl font-semibold text-white">
        Incident Timeline
      </h3>

      <div className="mt-8 space-y-5">
        {timeline.map((item, index) => (
          <div key={index} className="flex gap-4">
            <div className="mt-1 h-3 w-3 rounded-full bg-cyan-400" />

            <p className="text-zinc-300">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}