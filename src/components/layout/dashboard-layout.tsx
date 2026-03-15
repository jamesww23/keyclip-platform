"use client";

import { useState } from "react";
import { Sidebar } from "./sidebar";
import { OperatorChat } from "@/components/chat/operator-chat";
import { Button } from "@/components/ui/button";
import { MessageSquareText, X } from "lucide-react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="flex h-screen bg-zinc-50/50">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Central Work Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="sticky top-0 z-20 flex items-center justify-end border-b border-zinc-100 bg-white/90 px-4 py-3 backdrop-blur xl:hidden">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setChatOpen(true)}
              aria-label="Open operator chat"
            >
              <MessageSquareText className="mr-1.5 h-3.5 w-3.5" />
              Operator Chat
            </Button>
          </div>
          {children}
        </main>

        {/* Right Chat Panel */}
        <div className="hidden w-[380px] shrink-0 border-l border-zinc-100 bg-white xl:block">
          <OperatorChat />
        </div>
      </div>

      {chatOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-zinc-950/35 backdrop-blur-[1px]"
            onClick={() => setChatOpen(false)}
            aria-label="Close operator chat"
          />
          <div className="absolute inset-x-3 bottom-3 top-20 flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-zinc-900">Keyclip Operator</p>
                <p className="text-xs text-zinc-400">Portfolio-aware chat on smaller screens</p>
              </div>
              <Button type="button" size="icon-sm" variant="ghost" onClick={() => setChatOpen(false)} aria-label="Dismiss operator chat">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="min-h-0 flex-1">
              <OperatorChat />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
