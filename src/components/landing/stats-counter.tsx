"use client";
import { useCounter } from "@/hooks/use-counter";

interface StatItemProps {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  duration?: number;
}

function StatItem({ target, prefix = "", suffix = "", label, duration = 1500 }: StatItemProps) {
  const { count, ref } = useCounter(target, duration);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1 py-2">
      <span className="text-3xl font-bold tracking-tight text-zinc-900">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="text-sm text-zinc-500">{label}</span>
    </div>
  );
}

const stats: StatItemProps[] = [
  { target: 8650, prefix: "$", label: "Portfolio MRR tracked", duration: 1800 },
  { target: 3, label: "Apps monitored", duration: 800 },
  { target: 31900, label: "Monthly active users", duration: 2000 },
  { target: 67, suffix: "/100", label: "Portfolio health score", duration: 1200 },
];

export function StatsCounter() {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`${
            i > 0 ? "md:border-l md:border-zinc-200" : ""
          }`}
        >
          <StatItem {...stat} />
        </div>
      ))}
    </div>
  );
}
