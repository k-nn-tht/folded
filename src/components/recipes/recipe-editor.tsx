"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";

import { rescaleRecipeAction, saveRecipeAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Recipe } from "@/schemas/recipe";

function SaveButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Saving..." : "Save recipe"}</Button>;
}

export function RecipeEditor({ recipe }: { recipe: Recipe }) {
  const [targetServings, setTargetServings] = useState(String(recipe.servings));

  return (
    <div className="space-y-6">
      <form action={saveRecipeAction} className="space-y-6">
        <input type="hidden" name="id" value={recipe.id} />

        <section className="rounded-[28px] border border-ink/10 bg-white p-6 shadow-panel">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Recipe title</label>
                <Input name="title" defaultValue={recipe.title} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Description</label>
                <Textarea name="description" defaultValue={recipe.description ?? ""} className="min-h-[100px]" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">Source URL</label>
                <Input value={recipe.sourceUrl} readOnly />
              </div>
            </div>

            <div className="rounded-[28px] bg-cream p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Servings</p>
              <p className="mt-3 text-4xl font-semibold text-ink">{recipe.servings}</p>
              <div className="mt-6 space-y-3">
                <label className="block text-sm font-medium text-ink">Target servings</label>
                <Input value={targetServings} onChange={(event) => setTargetServings(event.target.value)} />
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="submit"
                    formAction={rescaleRecipeAction}
                    variant="secondary"
                    name="targetServings"
                    value={targetServings}
                  >
                    Rescale recipe
                  </Button>
                  <span className="text-sm text-slate">
                    {recipe.servings} to {targetServings || recipe.servings} servings
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-ink/10 bg-white p-6 shadow-panel">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-ink">Ingredients</h2>
            <p className="text-sm text-slate">Numeric quantities scale deterministically. Ambiguous ones stay untouched.</p>
          </div>
          <div className="space-y-4">
            {recipe.ingredients.map((ingredient, index) => (
              <div key={ingredient.id} className="grid gap-3 rounded-3xl border border-ink/10 bg-cream p-4 md:grid-cols-[0.18fr_0.18fr_1fr_1fr_auto]">
                <input type="hidden" name={`ingredients.${index}.id`} value={ingredient.id} />
                <input type="hidden" name={`ingredients.${index}.optional`} value={String(ingredient.optional)} />
                <Input name={`ingredients.${index}.quantity`} defaultValue={ingredient.quantity ?? ""} placeholder="Qty" />
                <Input name={`ingredients.${index}.unit`} defaultValue={ingredient.unit ?? ""} placeholder="Unit" />
                <Input
                  name={`ingredients.${index}.ingredientName`}
                  defaultValue={ingredient.ingredientName}
                  placeholder="Ingredient"
                />
                <Input
                  name={`ingredients.${index}.preparationNote`}
                  defaultValue={ingredient.preparationNote ?? ""}
                  placeholder="Preparation note"
                />
                <div className="text-sm text-slate">
                  {ingredient.warnings.length ? ingredient.warnings.join(", ") : ingredient.confidence ? `${Math.round(ingredient.confidence * 100)}% confidence` : "No warnings"}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-ink/10 bg-white p-6 shadow-panel">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-ink">Steps</h2>
            <p className="text-sm text-slate">Edit the normalized instructions before saving to your dashboard.</p>
          </div>
          <div className="space-y-4">
            {recipe.steps.map((step, index) => (
              <div key={step.id} className="grid gap-3 rounded-3xl border border-ink/10 bg-cream p-4 md:grid-cols-[80px_1fr]">
                <input type="hidden" name={`steps.${index}.id`} value={step.id} />
                <Input name={`steps.${index}.stepNumber`} defaultValue={String(step.stepNumber)} />
                <Textarea name={`steps.${index}.instruction`} defaultValue={step.instruction} className="min-h-[96px]" />
              </div>
            ))}
          </div>
        </section>

        <input type="hidden" name="servings" value={targetServings || String(recipe.servings)} />
        {recipe.notes.map((note, index) => (
          <input key={`${note}-${index}`} type="hidden" name={`notes.${index}`} value={note} />
        ))}

        <div className="flex justify-end">
          <SaveButton />
        </div>
      </form>
    </div>
  );
}
