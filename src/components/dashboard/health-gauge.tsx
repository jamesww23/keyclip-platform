"use client";

import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

interface HealthGaugeProps {
  score: number;
  size?: number;
}

function getColor(score: number): string {
  if (score >= 70) return "#10b981";
  if (score >= 50) return "#f59e0b";
  return "#ef4444";
}

export function HealthGauge({ score, size = 80 }: HealthGaugeProps) {
  const color = getColor(score);
  const data = [{ value: score, fill: color }];

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <RadialBarChart
        width={size}
        height={size}
        cx={size / 2}
        cy={size / 2}
        innerRadius={size * 0.35}
        outerRadius={size * 0.48}
        barSize={size * 0.12}
        data={data}
        startAngle={90}
        endAngle={-270}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          angleAxisId={0}
          tick={false}
        />
        <RadialBar
          background={{ fill: "#f4f4f5" }}
          dataKey="value"
          cornerRadius={size * 0.06}
          isAnimationActive={true}
        />
      </RadialBarChart>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ pointerEvents: "none" }}
      >
        <span
          className="font-bold leading-none text-zinc-900"
          style={{ fontSize: size * 0.22 }}
        >
          {score}
        </span>
        <span
          className="text-zinc-400"
          style={{ fontSize: size * 0.12 }}
        >
          /100
        </span>
      </div>
    </div>
  );
}
