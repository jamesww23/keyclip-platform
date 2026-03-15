"use client";

import { KPICards } from "@/components/dashboard/kpi-cards";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { RPUChart } from "@/components/dashboard/rpu-chart";
import { MonetizationDonut } from "@/components/dashboard/monetization-donut";
import { AppTable } from "@/components/dashboard/app-table";
import { AgentWidget } from "@/components/dashboard/agent-widget";
import { AutonomousMode } from "@/components/dashboard/autonomous-mode";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { getPortfolioMetrics } from "@/lib/scoring";

export default function DashboardPage() {
  const metrics = getPortfolioMetrics();

  return (
    <DashboardLayout>
      <div className="p-6 pb-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Portfolio Overview
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            3 apps monitored &middot; Last updated 2 min ago
          </p>
        </div>

        {/* KPI Cards */}
        <div className="mb-6">
          <KPICards metrics={metrics} />
        </div>

        {/* Agent Brief — most prominent section */}
        <div className="mb-6">
          <AgentWidget />
        </div>

        {/* Advisory Mode */}
        <div className="mb-6">
          <AutonomousMode />
        </div>

        {/* Charts Row */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <MonetizationDonut />
        </div>

        <div className="mb-6">
          <RPUChart />
        </div>

        {/* App Table */}
        <div>
          <AppTable />
        </div>
      </div>
    </DashboardLayout>
  );
}
