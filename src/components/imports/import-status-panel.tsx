import { AlertTriangle, CheckCircle2, CircleDashed, LoaderCircle, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ImportJob } from "@/schemas/recipe";

const statusIconMap = {
  queued: CircleDashed,
  extracting: LoaderCircle,
  normalizing: LoaderCircle,
  review_needed: AlertTriangle,
  failed: XCircle,
  complete: CheckCircle2
};

export function ImportStatusPanel({ job }: { job: ImportJob }) {
  const StatusIcon = statusIconMap[job.status];

  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Import Status</p>
          <h1 className="mt-3 text-3xl font-semibold text-ink">Instagram Reel import</h1>
        </div>
        <Badge className="gap-2 capitalize">
          <StatusIcon className="h-4 w-4" />
          {job.status.replace("_", " ")}
        </Badge>
      </div>

      <div className="mt-6 space-y-4">
        {job.statusTimeline.map((event, index) => {
          const TimelineIcon = statusIconMap[event.status];

          return (
            <div key={`${event.status}-${index}`} className="flex gap-4 rounded-3xl border border-ink/10 bg-cream px-4 py-4">
              <TimelineIcon className="mt-1 h-5 w-5 text-moss" />
              <div>
                <p className="text-sm font-medium capitalize text-ink">{event.status.replace("_", " ")}</p>
                <p className="text-sm text-slate">{event.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {job.errorMessage ? (
        <div className="mt-6 rounded-3xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700">{job.errorMessage}</div>
      ) : null}
    </Card>
  );
}
