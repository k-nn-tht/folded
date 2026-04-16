import { AppShell } from "@/components/layout/app-shell";
import { RecipeCard } from "@/components/recipes/recipe-card";
import { Card } from "@/components/ui/card";
import { getRecentRecipesByUser } from "@/db/repositories/recipes";
import { requireUserId } from "@/lib/auth";

export default async function SavedRecipesPage() {
  const userId = await requireUserId();
  const recipes = await getRecentRecipesByUser(userId);

  return (
    <AppShell currentPath="/recipes">
      <section className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Saved recipes</p>
        <h1 className="mt-3 text-4xl font-semibold text-ink">Imported recipes, cleaned up and kept in one place.</h1>
      </section>

      {recipes.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <Card>
          <p className="text-sm text-slate">No saved recipes yet. Start with a Reel import from your dashboard.</p>
        </Card>
      )}
    </AppShell>
  );
}
