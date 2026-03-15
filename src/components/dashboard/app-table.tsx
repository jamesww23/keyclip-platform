"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockApps } from "@/data/mock-apps";
import { Search, ChevronRight } from "lucide-react";
import { TrendIcon } from "@/components/shared/trend-icon";
import { AgentStatusIcon } from "@/components/shared/agent-status-icon";

function StatusBadge({ score }: { score: number }) {
  if (score >= 70)
    return (
      <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700 text-xs">
        Healthy
      </Badge>
    );
  if (score >= 50)
    return (
      <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700 text-xs">
        Attention
      </Badge>
    );
  return (
    <Badge variant="outline" className="border-red-200 bg-red-50 text-red-700 text-xs">
      At Risk
    </Badge>
  );
}

export function AppTable() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "healthy" | "attention">("all");

  const filteredApps = useMemo(() => {
    return mockApps.filter((app) => {
      const matchesQuery =
        app.name.toLowerCase().includes(query.toLowerCase()) ||
        app.category.toLowerCase().includes(query.toLowerCase()) ||
        app.platform.toLowerCase().includes(query.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "healthy" && app.healthScore >= 70) ||
        (statusFilter === "attention" && app.healthScore < 70);

      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  return (
    <Card className="border-zinc-200/60">
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-zinc-900">
              App Overview
            </CardTitle>
            <p className="mt-1 text-xs text-zinc-400">
              Search by app, platform, or category and focus the review on the apps that need attention.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps"
                className="pl-8 text-sm"
                aria-label="Search apps"
              />
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1">
              <Button type="button" size="sm" variant={statusFilter === "all" ? "secondary" : "ghost"} onClick={() => setStatusFilter("all")}>
                All
              </Button>
              <Button type="button" size="sm" variant={statusFilter === "healthy" ? "secondary" : "ghost"} onClick={() => setStatusFilter("healthy")}>
                Healthy
              </Button>
              <Button type="button" size="sm" variant={statusFilter === "attention" ? "secondary" : "ghost"} onClick={() => setStatusFilter("attention")}>
                Needs Attention
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <table className="min-w-[760px] w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="pb-3 pl-6 pr-4 text-left font-medium text-zinc-400">App</th>
                <th className="px-4 pb-3 text-left font-medium text-zinc-400">Category</th>
                <th className="px-4 pb-3 text-left font-medium text-zinc-400">Platform</th>
                <th className="px-4 pb-3 text-right font-medium text-zinc-400">MRR</th>
                <th className="px-4 pb-3 text-right font-medium text-zinc-400">RPU</th>
                <th className="px-4 pb-3 text-center font-medium text-zinc-400">Trend</th>
                <th className="px-4 pb-3 text-center font-medium text-zinc-400">Agent</th>
                <th className="pb-3 pl-4 pr-6 text-center font-medium text-zinc-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => (
                <tr
                  key={app.id}
                  className="border-b border-zinc-50 transition-colors last:border-0 hover:bg-zinc-50/50"
                >
                  <td className="py-4 pl-6 pr-4">
                    <Link
                      href={`/dashboard/${app.id}`}
                      className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
                    >
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-sm"
                        style={{ backgroundColor: `${app.color}15` }}
                      >
                        {app.icon}
                      </div>
                      <span className="font-medium text-zinc-900">{app.name}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-4 text-zinc-500">{app.category}</td>
                  <td className="px-4 py-4 text-zinc-500">{app.platform}</td>
                  <td className="px-4 py-4 text-right font-medium text-zinc-900">
                    ${app.monthlyRevenue.toLocaleString()}
                  </td>
                  <td className="px-4 py-4 text-right font-medium text-zinc-900">
                    ${app.revenuePerUser.toFixed(2)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <TrendIcon trend={app.growthTrend} />
                      <span className={`text-xs font-medium ${
                        app.growthTrend === "up" ? "text-emerald-600" : app.growthTrend === "down" ? "text-red-500" : "text-zinc-400"
                      }`}>
                        {app.growthPercent > 0 ? "+" : ""}{app.growthPercent}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center">
                      <AgentStatusIcon status={app.agentStatus} />
                    </div>
                  </td>
                  <td className="py-4 pl-4 pr-6">
                    <div className="flex items-center justify-center gap-2">
                      <StatusBadge score={app.healthScore} />
                      <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
                    </div>
                  </td>
                </tr>
              ))}
              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-10 text-center text-sm text-zinc-400">
                    No apps match that filter yet. Try a broader search or switch back to all apps.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
