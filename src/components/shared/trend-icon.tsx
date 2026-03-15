import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface TrendIconProps {
  trend: "up" | "down" | "stable";
  className?: string;
}

export function TrendIcon({ trend, className = "h-4 w-4" }: TrendIconProps) {
  if (trend === "up") return <TrendingUp className={`${className} text-emerald-500`} />;
  if (trend === "down") return <TrendingDown className={`${className} text-red-500`} />;
  return <Minus className={`${className} text-zinc-400`} />;
}
