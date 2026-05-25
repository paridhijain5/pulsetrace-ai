export default function AIStatus() {
  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4 flex items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-indigo-300">
          Autonomous Detection Engine
        </h3>

        <p className="text-xs text-indigo-200/70 mt-1">
          Monitoring anomalies across distributed services
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />

        <span className="text-xs text-emerald-300">
          Active
        </span>
      </div>
    </div>
  );
}