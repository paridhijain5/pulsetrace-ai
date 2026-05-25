export default function AssistantPanel() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <h3 className="text-lg font-semibold text-white">
        Incident Assistant
      </h3>

      <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
        <p className="text-sm text-zinc-400">
          Probable root cause isolated in authentication-service.

          Anomalous database latency detected after deployment v2.4.1.

          Confidence Score: 92%
        </p>
      </div>

      <div className="mt-4 flex gap-3">
        <button className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500/80 transition">
          Generate Fix
        </button>

        <button className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 transition">
          View Incident
        </button>
      </div>
    </div>
  );
}