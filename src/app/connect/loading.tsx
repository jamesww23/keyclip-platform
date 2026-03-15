import { Card, CardContent } from "@/components/ui/card";

export default function ConnectLoading() {
  return (
    <div className="p-6 pb-12">
      <div className="mb-8 space-y-2">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-zinc-200" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-zinc-100" />
      </div>

      <div className="max-w-3xl space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="border-zinc-200/60">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="h-12 w-12 animate-pulse rounded-xl bg-zinc-100" />
                  <div className="space-y-2">
                    <div className="h-5 w-40 animate-pulse rounded bg-zinc-200" />
                    <div className="h-4 w-60 animate-pulse rounded bg-zinc-100" />
                  </div>
                </div>
                <div className="h-6 w-24 animate-pulse rounded-full bg-zinc-100" />
              </div>
              <div className="h-10 animate-pulse rounded-xl bg-zinc-50" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
