import { AppShell } from "@/components/layout/app-shell";
import { ConfidencePanel } from "@/components/recipes/confidence-panel";
import { RecipeEditor } from "@/components/recipes/recipe-editor";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getRecipeById } from "@/db/repositories/recipes";
import { requireUserId } from "@/lib/auth";

export default async function RecipeReviewPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ scaledFrom?: string; scaledTo?: string; warnings?: string }>;
}) {
  const userId = await requireUserId();
  const { id } = await params;
  const query = await searchParams;
  const recipe = await getRecipeById(id, userId);
  const scalingWarnings = query.warnings ? decodeURIComponent(query.warnings).split("|").filter(Boolean) : [];

  return (
    <AppShell currentPath="/recipes">
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Badge>Instagram source</Badge>
            <Badge>{recipe.ingredients.length} ingredients</Badge>
            <Badge>{recipe.steps.length} steps</Badge>
          </div>

          {query.scaledFrom && query.scaledTo ? (
            <Card className="mb-6 border-moss/20 bg-sage/25">
              <p className="text-sm text-ink">
                Rescaled from {query.scaledFrom} to {query.scaledTo} servings.
              </p>
              {scalingWarnings.length ? <p className="mt-2 text-sm text-slate">{scalingWarnings.join(" ")}</p> : null}
            </Card>
          ) : null}

          <RecipeEditor recipe={recipe} />
        </div>

        <div className="space-y-6">
          <ConfidencePanel extractionConfidence={recipe.extractionConfidence} warnings={recipe.warnings} />
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Raw extracted text</p>
            <pre className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate">{recipe.rawExtractedText}</pre>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
