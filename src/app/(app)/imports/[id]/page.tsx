import Link from "next/link";

import { AppShell } from "@/components/layout/app-shell";
import { ImportStatusPanel } from "@/components/imports/import-status-panel";
import { Card } from "@/components/ui/card";
import { getImportJobById } from "@/db/repositories/import-jobs";
import { requireUserId } from "@/lib/auth";

export default async function ImportJobPage({ params }: { params: Promise<{ id: string }> }) {
  const userId = await requireUserId();
  const { id } = await params;
  const job = await getImportJobById(id, userId);

  return (
    <AppShell currentPath="/dashboard">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.42fr]">
        <ImportStatusPanel job={job} />
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Import metadata</p>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-slate">Source URL</dt>
              <dd className="mt-1 break-all text-ink">{job.sourceUrl}</dd>
            </div>
            <div>
              <dt className="text-slate">Provider</dt>
              <dd className="mt-1 text-ink">{job.extractorProvider}</dd>
            </div>
            <div>
              <dt className="text-slate">Warnings</dt>
              <dd className="mt-1 text-ink">{job.warnings.length ? job.warnings.join(", ") : "None"}</dd>
            </div>
          </dl>

          <div className="mt-8">
            {job.recipeId ? (
              <Link href={`/recipes/${job.recipeId}/review`} className="text-sm font-medium text-ink">
                Open recipe review
              </Link>
            ) : (
              <p className="text-sm text-slate">No recipe draft was created for this import.</p>
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
