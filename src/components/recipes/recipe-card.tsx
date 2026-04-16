import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Recipe } from "@/schemas/recipe";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Saved Recipe</p>
            <h3 className="mt-3 text-xl font-semibold text-ink">{recipe.title}</h3>
          </div>
          <Badge>{recipe.servings} servings</Badge>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate">{recipe.description || "No description added yet."}</p>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <Badge>{recipe.ingredients.length} ingredients</Badge>
          <Badge>{recipe.steps.length} steps</Badge>
        </div>
        <Link href={`/recipes/${recipe.id}/review`} className="inline-flex items-center gap-2 text-sm font-medium text-ink">
          Open
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  );
}
