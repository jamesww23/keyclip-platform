import { AlertCircle, Activity, CheckCircle2 } from "lucide-react";

interface AgentStatusIconProps {
  status: string;
  className?: string;
}

export function AgentStatusIcon({ status, className = "h-3.5 w-3.5" }: AgentStatusIconProps) {
  if (status === "action-needed") return <AlertCircle className={`${className} text-amber-500`} />;
  if (status === "optimizing") return <Activity className={`${className} text-indigo-500`} />;
  return <CheckCircle2 className={`${className} text-emerald-500`} />;
}
