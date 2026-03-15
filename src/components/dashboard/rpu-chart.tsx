"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { mockApps } from "@/data/mock-apps";
import {
  CHART_TOOLTIP_STYLE,
  CHART_LABEL_STYLE,
  CHART_GRID_STROKE,
  CHART_AXIS_STYLE,
} from "@/lib/chart-config";

type Mode = "current" | "trend";

export function RPUChart() {
  const [mode, setMode] = useState<Mode>("current");

  // Current mode data
  const barData = mockApps.map((app) => ({
    name: app.name,
    rpu: app.revenuePerUser,
    color: app.color,
  }));

  // Trend mode data: combine all apps' rpuHistory by month
  const months = mockApps[0].rpuHistory.map((h) => h.month);
  const trendData = months.map((month) => {
    const point: Record<string, string | number> = { month };
    mockApps.forEach((app) => {
      const entry = app.rpuHistory.find((h) => h.month === month);
      point[app.name] = entry ? entry.rpu : 0;
    });
    return point;
  });

  return (
    <Card className="border-zinc-200/60">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-zinc-900">
              Revenue Per User by App
            </CardTitle>
            <p className="text-sm text-zinc-400">
              RPU comparison vs $0.35 benchmark
            </p>
          </div>
          <div className="flex gap-1">
            <Button
              variant={mode === "current" ? "secondary" : "ghost"}
              size="xs"
              onClick={() => setMode("current")}
            >
              Current
            </Button>
            <Button
              variant={mode === "trend" ? "secondary" : "ghost"}
              size="xs"
              onClick={() => setMode("trend")}
            >
              Trend
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {mode === "current" ? (
              <BarChart
                data={barData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  {barData.map((entry) => (
                    <linearGradient
                      key={entry.name}
                      id={`barGrad${entry.name}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={entry.color}
                        stopOpacity={1}
                      />
                      <stop
                        offset="100%"
                        stopColor={entry.color}
                        stopOpacity={0.4}
                      />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={CHART_GRID_STROKE}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  {...CHART_AXIS_STYLE}
                />
                <YAxis
                  tick={CHART_AXIS_STYLE.tick}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v.toFixed(2)}`}
                  domain={[0, 0.7]}
                />
                <Tooltip
                  contentStyle={CHART_TOOLTIP_STYLE}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => [
                    `$${Number(value).toFixed(2)}`,
                    "RPU",
                  ]}
                  labelStyle={CHART_LABEL_STYLE}
                />
                <ReferenceLine
                  y={0.35}
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  label={{
                    value: "Benchmark $0.35",
                    position: "right",
                    fontSize: 11,
                    fill: "#ef4444",
                  }}
                />
                <Bar
                  dataKey="rpu"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={60}
                  isAnimationActive={true}
                >
                  {barData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={`url(#barGrad${entry.name})`}
                    />
                  ))}
                </Bar>
              </BarChart>
            ) : (
              <LineChart
                data={trendData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={CHART_GRID_STROKE}
                />
                <XAxis
                  dataKey="month"
                  {...CHART_AXIS_STYLE}
                />
                <YAxis
                  tick={CHART_AXIS_STYLE.tick}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v.toFixed(2)}`}
                  domain={[0, 0.7]}
                />
                <Tooltip
                  contentStyle={CHART_TOOLTIP_STYLE}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => [
                    `$${Number(value).toFixed(2)}`,
                    "RPU",
                  ]}
                  labelStyle={CHART_LABEL_STYLE}
                />
                <ReferenceLine
                  y={0.35}
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  label={{
                    value: "Benchmark $0.35",
                    position: "right",
                    fontSize: 11,
                    fill: "#ef4444",
                  }}
                />
                {mockApps.map((app) => (
                  <Line
                    key={app.name}
                    type="monotone"
                    dataKey={app.name}
                    stroke={app.color}
                    strokeWidth={2}
                    dot={{ r: 3, fill: app.color }}
                    isAnimationActive={true}
                  />
                ))}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
