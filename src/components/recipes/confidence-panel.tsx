import { AlertTriangle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ConfidencePanel({
  extractionConfidence,
  warnings
}: {
  extractionConfidence: number;
  warnings: string[];
}) {
  return (
    <Card className="bg-ink text-cream">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">Confidence</p>
          <h2 className="mt-3 text-2xl font-semibold">{Math.round(extractionConfidence * 100)}%</h2>
        </div>
        <Badge className="border-white/10 bg-white/10 text-cream">Review needed</Badge>
      </div>

      <div className="mt-6 space-y-3">
        {warnings.length ? (
          warnings.map((warning) => (
            <div key={warning} className="flex gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>{warning}</span>
            </div>
          ))
        ) : (
          <p className="text-sm text-sage">No schema warnings. This recipe still supports manual edits before save.</p>
        )}
      </div>
    </Card>
  );
}
