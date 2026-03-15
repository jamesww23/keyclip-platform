import { Badge } from "@/components/ui/badge";

const config: Record<string, { label: string; className: string }> = {
  "action-needed": { label: "Action Needed", className: "border-amber-200 bg-amber-50 text-amber-700" },
  "optimizing": { label: "Optimizing", className: "border-indigo-200 bg-indigo-50 text-indigo-700" },
  "monitoring": { label: "Monitoring", className: "border-emerald-200 bg-emerald-50 text-emerald-700" },
};

export function AgentStatusBadge({ status }: { status: string }) {
  const c = config[status] || config["monitoring"];
  return <Badge variant="outline" className={c.className}>{c.label}</Badge>;
}
