"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  DollarSign,
  Users,
  Activity,
  Target,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { mockApps } from "@/data/mock-apps";
import { TrendIcon } from "@/components/shared/trend-icon";
import { AgentStatusBadge } from "@/components/shared/agent-status-badge";
import { Sparkline } from "@/components/dashboard/sparkline";
import { HealthGauge } from "@/components/dashboard/health-gauge";
import { RetentionChart } from "@/components/dashboard/retention-chart";
import {
  CHART_TOOLTIP_STYLE,
  CHART_LABEL_STYLE,
  CHART_GRID_STROKE,
  CHART_AXIS_STYLE,
} from "@/lib/chart-config";

const SUB_COLOR = "#6366f1";
const AD_COLOR = "#f59e0b";

function formatTooltipValue(value: unknown) {
  const normalized = Array.isArray(value) ? value[0] : value;
  return [`$${Number(normalized ?? 0).toFixed(2)}`, "RPU"] as const;
}

export default function AppDetailPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = use(params);
  const app = mockApps.find((a) => a.id === appId);

  if (!app) return notFound();

  // Monetization donut data
  const subRevenue = (app.subscriptionShare / 100) * app.monthlyRevenue;
  const adRevenue = (app.adMonetizationShare / 100) * app.monthlyRevenue;
  const donutData = [
    { name: "Subscription", value: subRevenue, color: SUB_COLOR },
    { name: "Ads", value: adRevenue, color: AD_COLOR },
  ];

  return (
    <DashboardLayout>
      <div className="p-6 pb-12">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
              style={{ backgroundColor: `${app.color}15` }}
            >
              {app.icon}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                  {app.name}
                </h1>
                <AgentStatusBadge status={app.agentStatus} />
              </div>
              <p className="mt-0.5 text-sm text-zinc-400">
                {app.category} &middot; {app.platform}
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <TrendIcon trend={app.growthTrend} />
              <span className={`text-sm font-medium ${
                app.growthTrend === "up" ? "text-emerald-600" : app.growthTrend === "down" ? "text-red-500" : "text-zinc-400"
              }`}>
                {app.growthPercent > 0 ? "+" : ""}{app.growthPercent}% MoM
              </span>
            </div>
          </div>
        </div>

        {/* KPI Row — with sparklines and gauge */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {/* MRR Card */}
          <Card className="border-zinc-200/60">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="h-3.5 w-3.5 text-zinc-300" />
                    <p className="text-xs font-medium text-zinc-400">MRR</p>
                  </div>
                  <p className="mt-1 text-xl font-bold text-zinc-900">
                    ${app.monthlyRevenue.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {app.growthPercent > 0 ? "+" : ""}{app.growthPercent}%
                  </p>
                </div>
                <Sparkline
                  data={app.revenueHistory.map((h) => h.revenue)}
                  color={app.color}
                  height={36}
                  width={80}
                />
              </div>
            </CardContent>
          </Card>

          {/* RPU Card */}
          <Card className="border-zinc-200/60">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5 text-zinc-300" />
                    <p className="text-xs font-medium text-zinc-400">Revenue / User</p>
                  </div>
                  <p className="mt-1 text-xl font-bold text-zinc-900">
                    ${app.revenuePerUser.toFixed(2)}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">{app.benchmarkGap}</p>
                </div>
                <Sparkline
                  data={app.rpuHistory.map((h) => h.rpu)}
                  color={app.revenuePerUser >= 0.30 ? "#10b981" : "#f59e0b"}
                  height={36}
                  width={80}
                />
              </div>
            </CardContent>
          </Card>

          {/* MAU Card */}
          <Card className="border-zinc-200/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-zinc-300" />
                    <p className="text-xs font-medium text-zinc-400">MAU</p>
                  </div>
                  <p className="mt-1 text-xl font-bold text-zinc-900">
                    {app.mau.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {app.monthlyInstalls.toLocaleString()} installs/mo
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health Score Card */}
          <Card className="border-zinc-200/60">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-zinc-300" />
                    <p className="text-xs font-medium text-zinc-400">Health Score</p>
                  </div>
                  <p className="mt-1 text-xl font-bold text-zinc-900">
                    {app.healthScore}/100
                  </p>
                  <p className="mt-0.5 text-xs capitalize text-zinc-400">
                    {app.agentStatus.replace("-", " ")}
                  </p>
                </div>
                <HealthGauge score={app.healthScore} size={56} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What Keyclip Recommends Next */}
        <Card className="mb-6 border-zinc-200/60">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-base font-semibold text-zinc-900">
                  What Keyclip Recommends Next
                </CardTitle>
                <p className="text-xs text-zinc-400">
                  AI-generated actions for {app.name}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              {app.recommendations.map((rec, i) => (
                <div
                  key={rec.id}
                  className="rounded-lg border border-zinc-100 bg-zinc-50/50 p-4"
                >
                  <div className="mb-2 flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-bold text-white">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-zinc-900">
                          {rec.recommendation}
                        </h4>
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${
                            rec.priority === "high"
                              ? "border-red-200 bg-red-50 text-red-600"
                              : rec.priority === "medium"
                              ? "border-amber-200 bg-amber-50 text-amber-600"
                              : "border-zinc-200 text-zinc-500"
                          }`}
                        >
                          {rec.priority} priority
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                        {rec.why}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <ArrowRight className="h-3 w-3 text-zinc-400" />
                        <span className="text-xs font-medium text-zinc-600">
                          Impact: {rec.impactArea}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Two Column: Issue/Opportunity + Monetization Donut */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Top Issue & Opportunity */}
          <div className="space-y-4">
            <Card className="border-zinc-200/60">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-amber-600">Current Top Issue</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-700">{app.topIssue}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-zinc-200/60">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">Top Opportunity</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-700">{app.topOpportunity}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monetization Donut */}
          <Card className="border-zinc-200/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-zinc-900">
                Revenue Mix
              </CardTitle>
              <p className="text-xs text-zinc-400">Subscription vs Ad revenue for {app.name}</p>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="flex items-center gap-6">
                <div className="relative h-[140px] w-[140px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={donutData}
                        cx="50%"
                        cy="50%"
                        innerRadius="58%"
                        outerRadius="88%"
                        paddingAngle={3}
                        dataKey="value"
                        stroke="none"
                      >
                        {donutData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] text-zinc-400">MRR</span>
                    <span className="text-base font-bold text-zinc-900">
                      ${app.monthlyRevenue.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-2">
                    <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: SUB_COLOR }} />
                    <div>
                      <p className="text-sm font-medium text-zinc-700">Subscription</p>
                      <p className="text-xs text-zinc-400">
                        ${Math.round(subRevenue).toLocaleString()} ({app.subscriptionShare}%)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: AD_COLOR }} />
                    <div>
                      <p className="text-sm font-medium text-zinc-700">Ads</p>
                      <p className="text-xs text-zinc-400">
                        ${Math.round(adRevenue).toLocaleString()} ({app.adMonetizationShare}%)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Retention Chart */}
        <Card className="mb-6 border-zinc-200/60">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold text-zinc-900">
                  Retention vs Benchmark
                </CardTitle>
                <p className="text-xs text-zinc-400">
                  Your retention at D1, D7, D30 vs industry averages
                </p>
              </div>
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-zinc-900">{app.retentionD1}%</p>
                  <p className="text-[10px] text-zinc-400">Day 1</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-zinc-900">{app.retentionD7}%</p>
                  <p className="text-[10px] text-zinc-400">Day 7</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-zinc-900">{app.retentionD30}%</p>
                  <p className="text-[10px] text-zinc-400">Day 30</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-zinc-900">{app.conversionRate}%</p>
                  <p className="text-[10px] text-zinc-400">Conv.</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <RetentionChart
              retentionD1={app.retentionD1}
              retentionD7={app.retentionD7}
              retentionD30={app.retentionD30}
              appColor={app.color}
            />
          </CardContent>
        </Card>

        {/* RPU Trend Chart */}
        <Card className="mb-6 border-zinc-200/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-zinc-900">
              Revenue Per User Trend
            </CardTitle>
            <p className="text-xs text-zinc-400">6-month RPU trajectory</p>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={app.rpuHistory} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_STROKE} />
                  <XAxis
                    dataKey="month"
                    tick={CHART_AXIS_STYLE.tick}
                    axisLine={{ stroke: "#e4e4e7" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={CHART_AXIS_STYLE.tick}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v.toFixed(2)}`}
                  />
                  <Tooltip
                    contentStyle={CHART_TOOLTIP_STYLE}
                    formatter={formatTooltipValue}
                    labelStyle={CHART_LABEL_STYLE}
                  />
                  <Line
                    type="monotone"
                    dataKey="rpu"
                    stroke={app.color}
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: app.color }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Task History */}
        <Card className="border-zinc-200/60">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-zinc-900">
              Recent Operating Tasks
            </CardTitle>
            <p className="text-xs text-zinc-400">Suggested and completed tasks from Keyclip agent</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {app.taskHistory.map((task) => (
                <div key={task.id} className="flex items-start gap-3 rounded-lg border border-zinc-100 bg-zinc-50/30 p-3">
                  {task.status === "completed" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : task.status === "in-progress" ? (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                  ) : (
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-zinc-700">{task.task}</p>
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          task.status === "completed" ? "border-emerald-200 bg-emerald-50 text-emerald-600" :
                          task.status === "in-progress" ? "border-blue-200 bg-blue-50 text-blue-600" :
                          "border-zinc-200 text-zinc-400"
                        }`}
                      >
                        {task.status}
                      </Badge>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs text-zinc-400">{task.date}</span>
                      {task.outcome && (
                        <>
                          <span className="text-xs text-zinc-300">&middot;</span>
                          <span className="text-xs text-zinc-500">{task.outcome}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
