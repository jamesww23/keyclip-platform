"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  Loader2,
  Plug,
  RefreshCw,
} from "lucide-react";
import { Integration, mockIntegrations } from "@/data/mock-integrations";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

function IntegrationCard({
  integration,
  onConnect,
}: {
  integration: Integration;
  onConnect: (id: string) => void;
}) {
  const statusConfig = {
    connected: {
      label: "Connected",
      color: "border-emerald-200 bg-emerald-50 text-emerald-700",
      icon: Check,
    },
    syncing: {
      label: "Syncing",
      color: "border-blue-200 bg-blue-50 text-blue-700",
      icon: Loader2,
    },
    available: {
      label: "Available",
      color: "border-zinc-200 bg-zinc-50 text-zinc-500",
      icon: Plug,
    },
  };

  const status = statusConfig[integration.status];
  const StatusIcon = status.icon;

  return (
    <Card className="border-zinc-200/60 transition-all hover:border-zinc-300 hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-2xl">
              {integration.icon}
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-900">
                {integration.name}
              </h3>
              <p className="mt-0.5 text-sm text-zinc-500">
                {integration.description}
              </p>
              <Badge
                variant="outline"
                className="mt-2 text-[10px] border-zinc-200 text-zinc-400"
              >
                {integration.category}
              </Badge>
            </div>
          </div>
          <Badge variant="outline" className={`shrink-0 ${status.color}`}>
            <StatusIcon
              className={`mr-1 h-3 w-3 ${
                integration.status === "syncing" ? "animate-spin" : ""
              }`}
            />
            {status.label}
          </Badge>
        </div>

        {integration.dataPoints && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {integration.dataPoints.map((point) => (
              <span
                key={point}
                className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500"
              >
                {point}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
          {integration.status === "connected" && (
            <>
              <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                <RefreshCw className="h-3 w-3" />
                Last sync: {integration.lastSync}
              </span>
              <Button variant="ghost" size="sm" className="text-xs">
                Configure
              </Button>
            </>
          )}
          {integration.status === "syncing" && (
            <>
              <span className="flex items-center gap-1.5 text-xs text-blue-500">
                <Loader2 className="h-3 w-3 animate-spin" />
                Initial sync in progress...
              </span>
              <Button variant="ghost" size="sm" className="text-xs" disabled>
                Please wait
              </Button>
            </>
          )}
          {integration.status === "available" && (
            <>
              <span className="text-xs text-zinc-400">Not connected yet</span>
              <Button
                size="sm"
                className="text-xs"
                onClick={() => onConnect(integration.id)}
              >
                <Plug className="mr-1.5 h-3 w-3" />
                Connect
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ConnectPage() {
  const [integrations, setIntegrations] = useState<Integration[]>(mockIntegrations);

  const handleConnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "syncing" as const, lastSync: "Syncing..." } : i))
    );
    setTimeout(() => {
      setIntegrations((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, status: "connected" as const, lastSync: "Just now" } : i
        )
      );
    }, 2000);
  };

  const connectedCount = integrations.filter((i) => i.status === "connected").length;

  return (
    <DashboardLayout>
      <div className="p-6 pb-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Connect Data Sources
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Connect your analytics, monetization, and distribution tools.
            Keyclip normalizes the data so your AI operator has full visibility.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2">
            <span className="text-sm font-medium text-zinc-700">
              {connectedCount} of {integrations.length} connected
            </span>
            <div className="h-2 w-24 overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${(connectedCount / integrations.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="max-w-3xl space-y-4">
          {integrations.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              onConnect={handleConnect}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
