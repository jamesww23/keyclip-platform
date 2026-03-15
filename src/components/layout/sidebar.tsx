"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Plug,
  Bot,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mockApps } from "@/data/mock-apps";
import { TrendIcon } from "@/components/shared/trend-icon";
import { AgentStatusIcon } from "@/components/shared/agent-status-icon";

const navItems = [
  { href: "/dashboard", label: "Portfolio", icon: LayoutDashboard },
  { href: "/connect", label: "Data Sources", icon: Plug },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-[240px] shrink-0 flex-col border-r border-zinc-100 bg-white">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-zinc-100 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold text-white">
            K
          </div>
          <span className="text-lg font-semibold tracking-tight text-zinc-900">
            Keyclip
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-100 text-zinc-900"
                    : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Apps Section */}
        <div className="mt-6">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Apps
          </p>
          <div className="space-y-0.5">
            {mockApps.map((app) => {
              const isActive = pathname === `/dashboard/${app.id}`;
              return (
                <Link
                  key={app.id}
                  href={`/dashboard/${app.id}`}
                  className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
                  }`}
                >
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs"
                    style={{ backgroundColor: `${app.color}15` }}
                  >
                    {app.icon}
                  </div>
                  <div className="flex-1 truncate">
                    <span className="font-medium">{app.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <AgentStatusIcon status={app.agentStatus} />
                    <TrendIcon trend={app.growthTrend} />
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Operator */}
        <div className="mt-6">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            AI Operator
          </p>
          <div className="rounded-lg border border-zinc-100 bg-zinc-50/50 p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900">
                <Bot className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-xs font-medium text-zinc-700">
                Operator Active
              </span>
              <Badge
                variant="outline"
                className="ml-auto border-emerald-200 bg-emerald-50 text-[10px] text-emerald-600"
              >
                Online
              </Badge>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
              Monitoring 3 apps. 2 actions recommended this week.
            </p>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-zinc-100 px-4 py-3">
        <p className="text-[11px] text-zinc-400">Keyclip Prototype v0.1</p>
      </div>
    </aside>
  );
}
