"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertTriangle,
  Lightbulb,
  ListChecks,
  Bot,
} from "lucide-react";
import { getAgentFindings, getWeeklyPriorities } from "@/lib/scoring";

export function AgentWidget() {
  const findings = getAgentFindings();
  const priorities = getWeeklyPriorities();

  const risks = findings.filter((f) => f.type === "risk");
  const opportunities = findings.filter((f) => f.type === "opportunity");

  return (
    <Card className="border-zinc-200/60">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900">
            <Bot className="h-4.5 w-4.5 text-white" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold text-zinc-900">
              Portfolio Performance Agent
            </CardTitle>
            <p className="text-xs text-zinc-400">
              Analyzing 3 apps across 6 months of data
            </p>
          </div>
          <Badge
            variant="outline"
            className="ml-auto border-emerald-200 bg-emerald-50 text-emerald-700 text-xs"
          >
            Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Tabs defaultValue="risks" className="w-full">
          <TabsList className="mb-4 w-full grid grid-cols-3">
            <TabsTrigger value="risks" className="text-xs">
              <AlertTriangle className="mr-1.5 h-3 w-3" />
              Risks
            </TabsTrigger>
            <TabsTrigger value="opportunities" className="text-xs">
              <Lightbulb className="mr-1.5 h-3 w-3" />
              Opportunities
            </TabsTrigger>
            <TabsTrigger value="priorities" className="text-xs">
              <ListChecks className="mr-1.5 h-3 w-3" />
              Priorities
            </TabsTrigger>
          </TabsList>

          <TabsContent value="risks" className="mt-0">
            <div className="space-y-3">
              {risks.map((risk, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-zinc-100 bg-zinc-50/50 p-3.5"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="text-sm font-semibold text-zinc-900">
                      {risk.app}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        risk.severity === "high"
                          ? "border-red-200 bg-red-50 text-red-600"
                          : risk.severity === "medium"
                          ? "border-amber-200 bg-amber-50 text-amber-600"
                          : "border-zinc-200 bg-zinc-50 text-zinc-500"
                      }`}
                    >
                      {risk.severity}
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {risk.message}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="opportunities" className="mt-0">
            <div className="space-y-3">
              {opportunities.map((opp, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-zinc-100 bg-zinc-50/50 p-3.5"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="text-sm font-semibold text-zinc-900">
                      {opp.app}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        opp.severity === "high"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                          : "border-blue-200 bg-blue-50 text-blue-600"
                      }`}
                    >
                      {opp.severity} impact
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {opp.message}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="priorities" className="mt-0">
            <div className="space-y-3">
              {priorities.map((priority, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-zinc-100 bg-zinc-50/50 p-3.5"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-bold text-white">
                    {i + 1}
                  </div>
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-sm font-semibold text-zinc-900">
                        {priority.app}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-[10px] border-zinc-200 text-zinc-500"
                      >
                        {priority.category}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {priority.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
