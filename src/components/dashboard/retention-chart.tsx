"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  CHART_TOOLTIP_STYLE,
  CHART_LABEL_STYLE,
  CHART_GRID_STROKE,
  CHART_AXIS_STYLE,
} from "@/lib/chart-config";

interface RetentionChartProps {
  retentionD1: number;
  retentionD7: number;
  retentionD30: number;
  appColor: string;
}

const BENCHMARK_COLOR = "#e4e4e7";

export function RetentionChart({
  retentionD1,
  retentionD7,
  retentionD30,
  appColor,
}: RetentionChartProps) {
  const data = [
    { period: "Day 1", actual: retentionD1, benchmark: 45 },
    { period: "Day 7", actual: retentionD7, benchmark: 30 },
    { period: "Day 30", actual: retentionD30, benchmark: 20 },
  ];

  return (
    <div>
      <div className="h-[160px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_GRID_STROKE}
              horizontal={false}
            />
            <XAxis
              type="number"
              tick={CHART_AXIS_STYLE.tick}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
              domain={[0, 60]}
            />
            <YAxis
              type="category"
              dataKey="period"
              tick={CHART_AXIS_STYLE.tick}
              axisLine={false}
              tickLine={false}
              width={50}
            />
            <Tooltip
              contentStyle={CHART_TOOLTIP_STYLE}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any, name: any) => [
                `${Number(value)}%`,
                name === "actual" ? "Your app" : "Benchmark",
              ]}
              labelStyle={CHART_LABEL_STYLE}
            />
            <Bar
              dataKey="actual"
              fill={appColor}
              radius={[0, 4, 4, 0]}
              barSize={14}
              isAnimationActive={true}
            />
            <Bar
              dataKey="benchmark"
              fill={BENCHMARK_COLOR}
              radius={[0, 4, 4, 0]}
              barSize={14}
              isAnimationActive={true}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Simple legend */}
      <div className="mt-2 flex items-center justify-center gap-5">
        <div className="flex items-center gap-1.5">
          <div
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: appColor }}
          />
          <span className="text-xs text-zinc-500">Your app</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: BENCHMARK_COLOR }}
          />
          <span className="text-xs text-zinc-500">Benchmark</span>
        </div>
      </div>
    </div>
  );
}
