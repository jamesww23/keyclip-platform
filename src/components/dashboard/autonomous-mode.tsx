"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Zap, CheckCircle2 } from "lucide-react";
import { getAutonomousTasks } from "@/lib/scoring";

export function AutonomousMode() {
  const [enabled, setEnabled] = useState(false);
  const tasks = getAutonomousTasks();

  return (
    <Card className="border-zinc-200/60">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                enabled ? "bg-amber-500" : "bg-zinc-200"
              }`}
            >
              <Zap
                className={`h-4.5 w-4.5 ${
                  enabled ? "text-white" : "text-zinc-500"
                }`}
              />
            </div>
            <div>
              <CardTitle className="text-base font-semibold text-zinc-900">
                Autonomous Operator Mode
              </CardTitle>
              <p className="text-xs text-zinc-400">
                AI-generated operating tasks for this week
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400">
              {enabled ? "Active" : "Off"}
            </span>
            <Switch checked={enabled} onCheckedChange={setEnabled} />
          </div>
        </div>
      </CardHeader>

      {enabled && (
        <CardContent className="pt-0">
          <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
            <p className="text-xs font-medium text-amber-700">
              Advisory mode — these are recommendations, not automated actions.
              You decide what to execute.
            </p>
          </div>
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start gap-3 rounded-lg border border-zinc-100 bg-zinc-50/50 p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-xs font-semibold text-zinc-700">
                      {task.app}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        task.impact === "high"
                          ? "border-amber-200 bg-amber-50 text-amber-600"
                          : "border-zinc-200 bg-zinc-50 text-zinc-500"
                      }`}
                    >
                      {task.impact} impact
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-[10px] border-zinc-200 text-zinc-400"
                    >
                      {task.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-zinc-600">{task.task}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      )}

      {!enabled && (
        <CardContent className="pt-0">
          <div className="rounded-lg border border-dashed border-zinc-200 bg-zinc-50/30 px-4 py-8 text-center">
            <Zap className="mx-auto mb-2 h-6 w-6 text-zinc-300" />
            <p className="text-sm text-zinc-400">
              Enable to see AI-generated operating tasks for this week
            </p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
