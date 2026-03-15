"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { portfolioRevenueHistory, mockApps } from "@/data/mock-apps";
import {
  CHART_TOOLTIP_STYLE,
  CHART_LABEL_STYLE,
  CHART_GRID_STROKE,
  CHART_AXIS_STYLE,
} from "@/lib/chart-config";

type Range = "3M" | "6M";

const SERIES = mockApps.map((app) => ({
  key: app.name,
  color: app.color,
}));

export function RevenueChart() {
  const [range, setRange] = useState<Range>("6M");
  const [visibleSeries, setVisibleSeries] = useState<Record<string, boolean>>(
    () => Object.fromEntries(SERIES.map((s) => [s.key, true]))
  );

  const data =
    range === "3M"
      ? portfolioRevenueHistory.slice(-3)
      : portfolioRevenueHistory;

  const toggleSeries = (key: string) => {
    setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Card className="border-zinc-200/60">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-zinc-900">
              Portfolio Revenue Trend
            </CardTitle>
            <p className="text-sm text-zinc-400">
              Monthly revenue across all apps
            </p>
          </div>
          <div className="flex gap-1">
            <Button
              variant={range === "3M" ? "secondary" : "ghost"}
              size="xs"
              onClick={() => setRange("3M")}
            >
              3M
            </Button>
            <Button
              variant={range === "6M" ? "secondary" : "ghost"}
              size="xs"
              onClick={() => setRange("6M")}
            >
              6M
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                {SERIES.map((s) => (
                  <linearGradient
                    key={s.key}
                    id={`color${s.key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor={s.color}
                      stopOpacity={0.15}
                    />
                    <stop
                      offset="95%"
                      stopColor={s.color}
                      stopOpacity={0}
                    />
                  </linearGradient>
                ))}
              </defs>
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
                tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              />
              <Tooltip
                contentStyle={CHART_TOOLTIP_STYLE}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [
                  `$${Number(value).toLocaleString()}`,
                  undefined,
                ]}
                labelStyle={CHART_LABEL_STYLE}
              />
              {SERIES.map((s) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  stackId="1"
                  stroke={s.color}
                  strokeWidth={2}
                  fill={`url(#color${s.key})`}
                  opacity={visibleSeries[s.key] ? 1 : 0.08}
                  isAnimationActive={true}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Interactive legend */}
        <div className="mt-3 flex items-center justify-center gap-6">
          {SERIES.map((s) => (
            <button
              key={s.key}
              type="button"
              className={`flex items-center gap-2 transition-opacity ${
                visibleSeries[s.key] ? "opacity-100" : "opacity-40 line-through"
              }`}
              onClick={() => toggleSeries(s.key)}
            >
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-xs text-zinc-500">{s.key}</span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
