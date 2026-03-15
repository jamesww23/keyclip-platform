"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { mockApps } from "@/data/mock-apps";

const SUB_COLOR = "#6366f1";
const AD_COLOR = "#f59e0b";

export function MonetizationDonut() {
  const weightedSub = mockApps.reduce(
    (sum, app) => sum + (app.subscriptionShare / 100) * app.monthlyRevenue,
    0
  );
  const weightedAd = mockApps.reduce(
    (sum, app) => sum + (app.adMonetizationShare / 100) * app.monthlyRevenue,
    0
  );
  const total = weightedSub + weightedAd;
  const subPct = Math.round((weightedSub / total) * 100);
  const adPct = 100 - subPct;

  const data = [
    { name: "Subscription", value: weightedSub, color: SUB_COLOR },
    { name: "Ads", value: weightedAd, color: AD_COLOR },
  ];

  return (
    <Card className="border-zinc-200/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-zinc-900">
          Revenue Mix
        </CardTitle>
        <p className="text-sm text-zinc-400">
          Subscription vs Ad revenue
        </p>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="flex items-center gap-6">
          {/* Donut */}
          <div className="relative h-[160px] w-[160px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="90%"
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-zinc-400">MRR</span>
              <span className="text-lg font-bold text-zinc-900">
                ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2">
              <div
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: SUB_COLOR }}
              />
              <div>
                <p className="text-sm font-medium text-zinc-700">Subscription</p>
                <p className="text-xs text-zinc-400">
                  $
                  {weightedSub.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}{" "}
                  ({subPct}%)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: AD_COLOR }}
              />
              <div>
                <p className="text-sm font-medium text-zinc-700">Ads</p>
                <p className="text-xs text-zinc-400">
                  $
                  {weightedAd.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}{" "}
                  ({adPct}%)
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
