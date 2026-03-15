"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

interface ComparisonBadgeProps {
  value: number;
  benchmark: number;
  label?: string;
}

export function ComparisonBadge({
  value,
  benchmark,
  label = "vs benchmark",
}: ComparisonBadgeProps) {
  const diff = ((value - benchmark) / benchmark) * 100;
  const isPositive = diff >= 0;

  const Icon = isPositive ? TrendingUp : TrendingDown;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
        isPositive
          ? "bg-emerald-50 text-emerald-700"
          : "bg-red-50 text-red-700"
      }`}
    >
      <Icon className="h-3 w-3" />
      {isPositive ? "+" : ""}
      {diff.toFixed(1)}% {label}
    </span>
  );
}
