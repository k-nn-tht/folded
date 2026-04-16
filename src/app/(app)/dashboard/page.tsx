import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";

import { AppShell } from "@/components/layout/app-shell";
import { ImportForm } from "@/components/dashboard/import-form";
import { RecipeCard } from "@/components/recipes/recipe-card";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getImportJobsByUser } from "@/db/repositories/import-jobs";
import { getRecentRecipesByUser } from "@/db/repositories/recipes";
import { requireUserId } from "@/lib/auth";

export default async function DashboardPage() {
  const userId = await requireUserId();
  const [user, recentRecipes, importJobs] = await Promise.all([
    currentUser(),
    getRecentRecipesByUser(userId),
    getImportJobsByUser(userId)
  ]);

  return (
    <AppShell currentPath="/dashboard">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="bg-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Dashboard</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">Import Instagram recipes without locking yourself into a brittle scraper.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate">
            Welcome back{user?.firstName ? `, ${user.firstName}` : ""}. Paste a Reel URL to run the mock extraction pipeline and review the resulting recipe draft.
          </p>
          <div className="mt-8">
            <ImportForm />
          </div>
        </Card>

        <Card className="bg-ink text-cream">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">Recent imports</p>
          <div className="mt-5 space-y-4">
            {importJobs.length ? (
              importJobs.slice(0, 4).map((job) => (
                <div key={job.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <Badge className="border-white/10 bg-white/10 text-cream capitalize">{job.status.replace("_", " ")}</Badge>
                    <span className="text-xs text-sage">{job.extractorProvider}</span>
                  </div>
                  <p className="mt-3 truncate text-sm text-sage">{job.sourceUrl}</p>
                  {job.recipeId ? (
                    <Link href={`/recipes/${job.recipeId}/review`} className="mt-4 inline-flex text-sm font-medium text-cream">
                      Open recipe
                    </Link>
                  ) : (
                    <Link href={`/imports/${job.id}`} className="mt-4 inline-flex text-sm font-medium text-cream">
                      View import
                    </Link>
                  )}
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-sage">
                No imports yet. Paste your first Reel URL to generate a reviewable recipe draft.
              </div>
            )}
          </div>
        </Card>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Saved recipes</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">Recent recipe drafts and saved edits</h2>
          </div>
          <Link href="/recipes" className="text-sm font-medium text-ink">
            View all
          </Link>
        </div>

        {recentRecipes.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {recentRecipes.slice(0, 6).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <Card>
            <p className="text-sm text-slate">Your saved recipes will appear here after the first successful import.</p>
          </Card>
        )}
      </section>
    </AppShell>
  );
}
