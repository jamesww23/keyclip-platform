import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="p-6 pb-12">
      <div className="mb-6 space-y-2">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-zinc-200" />
        <div className="h-4 w-40 animate-pulse rounded bg-zinc-100" />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="border-zinc-200/60">
            <CardContent className="space-y-3 p-4">
              <div className="h-4 w-24 animate-pulse rounded bg-zinc-100" />
              <div className="h-8 w-28 animate-pulse rounded bg-zinc-200" />
              <div className="h-3 w-20 animate-pulse rounded bg-zinc-100" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mb-6 border-zinc-200/60">
        <CardHeader className="space-y-2">
          <div className="h-5 w-48 animate-pulse rounded bg-zinc-200" />
          <div className="h-3 w-36 animate-pulse rounded bg-zinc-100" />
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-zinc-100 bg-zinc-50/60 p-4">
              <div className="h-4 w-44 animate-pulse rounded bg-zinc-200" />
              <div className="mt-2 h-3 w-full animate-pulse rounded bg-zinc-100" />
              <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-zinc-100" />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="h-72 border-zinc-200/60">
          <CardContent className="p-4">
            <div className="h-full animate-pulse rounded-xl bg-zinc-100" />
          </CardContent>
        </Card>
        <Card className="h-72 border-zinc-200/60">
          <CardContent className="p-4">
            <div className="h-full animate-pulse rounded-xl bg-zinc-100" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
