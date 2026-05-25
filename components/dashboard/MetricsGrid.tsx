import MetricCard from "./MetricCard";

interface MetricsGridProps {
  metrics: {
    requests: string;
    incidents: string;
    response: string;
    uptime: string;
  };
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <MetricCard
        title="API Requests"
        value={metrics.requests}
        change="+12.4%"
      />

      <MetricCard
        title="Active Incidents"
        value={metrics.incidents}
        change="-18%"
      />

      <MetricCard
        title="Avg Response Time"
        value={metrics.response}
        change="-32ms"
      />

      <MetricCard
        title="System Uptime"
        value={metrics.uptime}
        change="+0.2%"
      />
    </div>
  );
}