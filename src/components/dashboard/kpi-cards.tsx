"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  DollarSign,
  Users,
  CreditCard,
  Activity,
} from "lucide-react";
import { PortfolioMetrics } from "@/lib/scoring";
import { portfolioSparklines } from "@/data/mock-apps";
import { Sparkline } from "@/components/dashboard/sparkline";
import { HealthGauge } from "@/components/dashboard/health-gauge";
import { ComparisonBadge } from "@/components/dashboard/comparison-badge";

interface KPICardsProps {
  metrics: PortfolioMetrics;
}

export function KPICards({ metrics }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total MRR */}
      <Card className="border-zinc-200/60 transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-500">Total MRR</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100">
              <DollarSign className="h-4 w-4 text-zinc-600" />
            </div>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-2xl font-bold tracking-tight text-zinc-900">
              ${metrics.totalMRR.toLocaleString()}
            </p>
            <Sparkline
              data={portfolioSparklines.mrr}
              color="#10b981"
              height={36}
              width={120}
            />
          </div>
          <p className="mt-1 text-xs font-medium text-emerald-600">
            +{metrics.mrrChange}% MoM
          </p>
        </CardContent>
      </Card>

      {/* Avg Revenue / User */}
      <Card className="border-zinc-200/60 transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-500">Avg Revenue / User</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100">
              <CreditCard className="h-4 w-4 text-zinc-600" />
            </div>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-2xl font-bold tracking-tight text-zinc-900">
              ${metrics.avgRevenuePerUser.toFixed(2)}
            </p>
            <Sparkline
              data={portfolioSparklines.avgRpu}
              color="#f59e0b"
              height={36}
              width={120}
            />
          </div>
          <div className="mt-1">
            <ComparisonBadge
              value={metrics.avgRevenuePerUser}
              benchmark={0.35}
              label="vs benchmark"
            />
          </div>
        </CardContent>
      </Card>

      {/* Paying User Rate */}
      <Card className="border-zinc-200/60 transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-500">Paying User Rate</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100">
              <Users className="h-4 w-4 text-zinc-600" />
            </div>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-2xl font-bold tracking-tight text-zinc-900">
              {metrics.payingUserRate}%
            </p>
            <Sparkline
              data={portfolioSparklines.payingUsers}
              color="#6366f1"
              height={36}
              width={120}
            />
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-400">
            {metrics.totalPayingUsers} paying users
          </p>
        </CardContent>
      </Card>

      {/* Portfolio Health */}
      <Card className="border-zinc-200/60 transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-500">Portfolio Health</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100">
              <Activity className="h-4 w-4 text-zinc-600" />
            </div>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <div>
              <p className="text-2xl font-bold tracking-tight text-zinc-900">
                {metrics.healthScore}/100
              </p>
              <p className="mt-1 text-xs font-medium text-zinc-400">
                Across 3 apps
              </p>
            </div>
            <HealthGauge score={metrics.healthScore} size={80} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
