"use client";

export function DashboardMockup() {
  return (
    <div
      className="mx-auto w-full max-w-[560px]"
      style={{
        transform: "perspective(1200px) rotateY(-4deg) rotateX(2deg)",
      }}
    >
      <div className="overflow-hidden rounded-xl shadow-2xl shadow-zinc-900/20">
        {/* Browser Chrome */}
        <div className="flex items-center gap-2 bg-zinc-800 px-3 py-2">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>
          <div className="ml-2 flex-1 rounded bg-zinc-700 px-3 py-1">
            <span className="text-[9px] text-zinc-400">keyclip.app/dashboard</span>
          </div>
          <div className="flex gap-1.5 text-zinc-500">
            <div className="h-2.5 w-3 rounded-sm border border-zinc-600" />
            <div className="h-2.5 w-2.5 rounded-sm border border-zinc-600" />
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex bg-white" style={{ aspectRatio: "16 / 10" }}>
          {/* Sidebar */}
          <div className="flex w-[52px] flex-shrink-0 flex-col items-center gap-3 border-r border-zinc-100 bg-zinc-950 px-2 py-3">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-white text-[8px] font-bold text-zinc-900">
              K
            </div>
            <div className="mt-1 h-px w-full bg-zinc-800" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-[6px] font-medium tracking-wider text-zinc-500">APPS</span>
            </div>
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-[7px] text-zinc-400">FF</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-violet-400" />
                <span className="text-[7px] text-zinc-400">WS</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="text-[7px] text-zinc-400">SN</span>
              </div>
            </div>
            <div className="mt-auto">
              <div className="h-4 w-4 rounded-full bg-zinc-800" />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* KPI Cards Row */}
            <div className="flex gap-2 border-b border-zinc-100 px-3 py-2.5">
              <div className="flex-1 rounded-md bg-zinc-50 px-2 py-1.5">
                <div className="text-[6px] text-zinc-400">MRR</div>
                <div className="text-[10px] font-bold text-zinc-900">$8.6k</div>
              </div>
              <div className="flex-1 rounded-md bg-zinc-50 px-2 py-1.5">
                <div className="text-[6px] text-zinc-400">RPU</div>
                <div className="text-[10px] font-bold text-zinc-900">$0.27</div>
              </div>
              <div className="flex-1 rounded-md bg-zinc-50 px-2 py-1.5">
                <div className="text-[6px] text-zinc-400">Conv.</div>
                <div className="text-[10px] font-bold text-emerald-600">3.1%</div>
              </div>
              <div className="flex-1 rounded-md bg-zinc-50 px-2 py-1.5">
                <div className="text-[6px] text-zinc-400">Health</div>
                <div className="text-[10px] font-bold text-zinc-900">67</div>
              </div>
            </div>

            {/* Charts Area */}
            <div className="flex flex-1 gap-2 p-3">
              <div className="flex flex-1 flex-col gap-2">
                {/* Revenue Chart */}
                <div className="flex-1 rounded-lg border border-zinc-100 p-2">
                  <div className="mb-1.5 text-[7px] font-medium text-zinc-400">Revenue Trend</div>
                  <div className="flex h-full items-end gap-[3px] pb-2">
                    <div className="w-full rounded-t bg-gradient-to-t from-indigo-400 to-indigo-300" style={{ height: "30%" }} />
                    <div className="w-full rounded-t bg-gradient-to-t from-indigo-400 to-indigo-300" style={{ height: "45%" }} />
                    <div className="w-full rounded-t bg-gradient-to-t from-indigo-400 to-indigo-300" style={{ height: "35%" }} />
                    <div className="w-full rounded-t bg-gradient-to-t from-indigo-400 to-indigo-300" style={{ height: "55%" }} />
                    <div className="w-full rounded-t bg-gradient-to-t from-indigo-400 to-indigo-300" style={{ height: "50%" }} />
                    <div className="w-full rounded-t bg-gradient-to-t from-indigo-400 to-indigo-300" style={{ height: "65%" }} />
                    <div className="w-full rounded-t bg-gradient-to-t from-violet-500 to-indigo-400" style={{ height: "70%" }} />
                  </div>
                </div>

                {/* Table Area */}
                <div className="rounded-lg border border-zinc-100 p-2">
                  <div className="mb-1.5 text-[7px] font-medium text-zinc-400">App Overview</div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <div className="h-1 flex-1 rounded bg-zinc-100" />
                      <div className="h-1 w-6 rounded bg-emerald-100" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <div className="h-1 flex-1 rounded bg-zinc-100" />
                      <div className="h-1 w-6 rounded bg-violet-100" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      <div className="h-1 flex-1 rounded bg-zinc-100" />
                      <div className="h-1 w-6 rounded bg-amber-100" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Health + Chat */}
              <div className="flex w-[80px] flex-col gap-2">
                {/* Health Score */}
                <div className="rounded-lg border border-zinc-100 p-2">
                  <div className="mb-1 text-[7px] font-medium text-zinc-400">Health</div>
                  <div className="flex items-center justify-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-emerald-400">
                      <span className="text-[8px] font-bold text-zinc-700">67</span>
                    </div>
                  </div>
                </div>

                {/* Chat Panel */}
                <div className="flex flex-1 flex-col rounded-lg border border-zinc-100 bg-zinc-50/50 p-1.5">
                  <div className="mb-1 text-[6px] font-medium text-zinc-400">AI Chat</div>
                  <div className="flex flex-1 flex-col justify-end gap-1">
                    <div className="rounded bg-zinc-200/60 px-1 py-0.5">
                      <div className="h-0.5 w-full rounded bg-zinc-300" />
                    </div>
                    <div className="rounded bg-indigo-100/60 px-1 py-0.5">
                      <div className="h-0.5 w-full rounded bg-indigo-200" />
                    </div>
                  </div>
                  <div className="mt-1 h-3 rounded border border-zinc-200 bg-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
