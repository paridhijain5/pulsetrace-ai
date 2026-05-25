"use client";

import Topbar from "@/components/layout/Topbar";

import AlertPopup from "@/components/dashboard/AlertPopup";
import Sidebar from "@/components/layout/Sidebar";

import MetricsGrid from "@/components/dashboard/MetricsGrid";
import AIStatus from "@/components/dashboard/AIStatus";

import TrafficChart from "@/components/charts/TrafficChart";

import IncidentFeed from "@/components/logs/IncidentFeed";
import LiveLogs from "@/components/logs/LiveLogs";

import IncidentAssistant from "@/components/dashboard/IncidentAssistant";
import IncidentTimeline from "@/components/dashboard/IncidentTimeline";

import { useMetricsSimulation } from "@/hooks/useMetricsSimulation";

export default function Home() {
  const metrics = useMetricsSimulation();

  return (
    <main className="min-h-screen bg-[#09090B] text-white overflow-hidden">

      <div className="ai-glow ai-glow-1" />
      <div className="ai-glow ai-glow-2" />

      <div className="relative z-10 flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 pl-[280px]">
          <div className="w-full px-10 py-8">

            <Topbar />

            {/* Top Header */}
            <div
              className="
              flex
              items-center
              justify-between
              border-b
              border-zinc-800
              pb-8
              "
            >
              <div>
                <h1
                  className="
                  text-5xl
                  font-bold
                  tracking-tight
                  text-white
                  "
                >
                  System Overview
                </h1>

                <p className="mt-3 text-lg text-zinc-500">
                  Real-time observability and incident monitoring
                </p>
              </div>

              <div
                className="
                flex
                items-center
                gap-3
                rounded-full
                border
                border-emerald-500/20
                bg-emerald-500/10
                px-5
                py-3
                "
              >
                <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />

                <span className="text-sm font-medium text-emerald-300">
                  All systems operational
                </span>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="space-y-8 pt-8">
              {/* Metrics */}
              <MetricsGrid metrics={metrics} />

              {/* AI Status */}
              <AIStatus />

              {/* Traffic + Incident Feed */}
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8 min-w-0">
                  <TrafficChart />
                </div>

                <div className="col-span-4 min-w-0">
                  <IncidentFeed />
                </div>
              </div>

              {/* Logs + Assistant */}
              <div className="grid grid-cols-12 gap-8 items-start">
                <div className="col-span-7 min-w-0">
                  <LiveLogs />
                </div>

                <div className="col-span-5 min-w-0">
                  <IncidentAssistant />
                </div>
              </div>

              {/* Timeline */}
              <div className="max-w-[1000px]">
                <IncidentTimeline />
              </div>
            </div>
          </div>
        </div>
      </div>
    <AlertPopup />
    </main>
  );
}