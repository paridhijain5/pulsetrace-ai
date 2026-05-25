"use client";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { time: "12:00", requests: 2400 },
  { time: "12:05", requests: 2210 },
  { time: "12:10", requests: 2290 },
  { time: "12:15", requests: 3000 },
  { time: "12:20", requests: 2780 },
  { time: "12:25", requests: 3890 },
  { time: "12:30", requests: 3490 },
];

export default function TrafficChart() {
  return (
    <div
      className="
      w-full
      min-w-0
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/80
      backdrop-blur-sm
      p-8
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-5xl font-bold text-white">
            API Traffic
          </h3>

          <p className="mt-2 text-zinc-500 text-xl">
            Real-time request volume monitoring
          </p>
        </div>

        <div
          className="
          rounded-full
          border
          border-cyan-500/20
          bg-cyan-500/10
          px-5
          py-2
          text-lg
          text-cyan-400
          "
        >
          Live
        </div>
      </div>

      {/* Chart */}
      <div className="mt-10 h-[420px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="colorRequests"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#06B6D4"
                  stopOpacity={0.45}
                />

                <stop
                  offset="95%"
                  stopColor="#06B6D4"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="time"
              stroke="#71717A"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 16 }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "1px solid #27272a",
                borderRadius: "16px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="requests"
              stroke="#06B6D4"
              strokeWidth={4}
              fillOpacity={1}
              fill="url(#colorRequests)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}