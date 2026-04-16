"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getRecipeById, updateRecipe } from "@/db/repositories/recipes";
import { createImportJobInputSchema, updateRecipeInputSchema } from "@/schemas/recipe";
import { requireUserId } from "@/lib/auth";
import { scaleIngredients } from "@/services/recipes/scaling";
import { runImportPipeline } from "@/services/import/import-service";

type FormState = {
  error: string;
};

function collectIndexedEntries(formData: FormData, prefix: string) {
  const bucket = new Map<number, Record<string, string>>();

  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") {
      continue;
    }

    const match = key.match(new RegExp(`^${prefix}\\.(\\d+)\\.(.+)$`));

    if (!match) {
      continue;
    }

    const [, rawIndex, field] = match;
    const index = Number(rawIndex);
    const current = bucket.get(index) ?? {};
    current[field] = value;
    bucket.set(index, current);
  }

  return [...bucket.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, entry]) => entry);
}

function collectNotes(formData: FormData) {
  return Array.from(formData.entries())
    .filter(([key, value]) => key.startsWith("notes.") && typeof value === "string")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, value]) => value as string);
}

function enrichIngredientMetadata<T extends { id: string }>(
  entries: T[],
  recipe: Awaited<ReturnType<typeof getRecipeById>>
) {
  return entries.map((entry) => {
    const existing = recipe.ingredients.find((ingredient) => ingredient.id === entry.id);

    return {
      ...entry,
      confidence: existing?.confidence ?? null,
      warnings: existing?.warnings ?? []
    };
  });
}

function enrichStepMetadata<T extends { id: string }>(entries: T[], recipe: Awaited<ReturnType<typeof getRecipeById>>) {
  return entries.map((entry) => {
    const existing = recipe.steps.find((step) => step.id === entry.id);

    return {
      ...entry,
      confidence: existing?.confidence ?? null
    };
  });
}

export async function createImportJobAction(_: FormState, formData: FormData): Promise<FormState> {
  const userId = await requireUserId();
  const sourceUrl = formData.get("sourceUrl");

  const parsed = createImportJobInputSchema.safeParse({
    sourceUrl
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Enter a valid Reel URL."
    };
  }

  const result = await runImportPipeline({
    userId,
    sourceUrl: parsed.data.sourceUrl
  });

  redirect(`/imports/${result.jobId}`);
}

export async function saveRecipeAction(formData: FormData) {
  const userId = await requireUserId();

  const payload = updateRecipeInputSchema.safeParse({
    id: formData.get("id"),
    title: formData.get("title"),
    description: formData.get("description"),
    servings: formData.get("servings"),
    notes: collectNotes(formData),
    ingredients: collectIndexedEntries(formData, "ingredients").map((entry) => ({
      id: entry.id,
      quantity: entry.quantity,
      unit: entry.unit,
      ingredientName: entry.ingredientName,
      preparationNote: entry.preparationNote,
      optional: entry.optional === "true"
    })),
    steps: collectIndexedEntries(formData, "steps").map((entry) => ({
      id: entry.id,
      stepNumber: entry.stepNumber,
      instruction: entry.instruction
    }))
  });

  if (!payload.success) {
    throw new Error(payload.error.issues[0]?.message ?? "Recipe update failed.");
  }

  const existingRecipe = await getRecipeById(payload.data.id, userId);

  const recipe = await updateRecipe({
    ...payload.data,
    ingredients: enrichIngredientMetadata(payload.data.ingredients, existingRecipe),
    steps: enrichStepMetadata(payload.data.steps, existingRecipe),
    userId
  });

  revalidatePath("/dashboard");
  revalidatePath("/recipes");
  revalidatePath("/dashboard");
  revalidatePath("/recipes");
  revalidatePath(`/recipes/${recipe.id}/review`);
  redirect(`/recipes/${recipe.id}/review`);
}

export async function rescaleRecipeAction(formData: FormData) {
  const userId = await requireUserId();
  const recipeId = String(formData.get("id"));
  const targetServings = Number(formData.get("targetServings") ?? formData.get("servings"));

  if (!Number.isFinite(targetServings) || targetServings <= 0) {
    redirect(`/recipes/${recipeId}/review`);
  }

  const recipe = await getRecipeById(recipeId, userId);
  const parsedPayload = updateRecipeInputSchema.safeParse({
    id: recipeId,
    title: formData.get("title"),
    description: formData.get("description"),
    servings: targetServings,
    notes: collectNotes(formData),
    ingredients: collectIndexedEntries(formData, "ingredients").map((entry) => ({
      id: entry.id,
      quantity: entry.quantity,
      unit: entry.unit,
      ingredientName: entry.ingredientName,
      preparationNote: entry.preparationNote,
      optional: entry.optional === "true"
    })),
    steps: collectIndexedEntries(formData, "steps").map((entry) => ({
      id: entry.id,
      stepNumber: entry.stepNumber,
      instruction: entry.instruction
    }))
  });

  if (!parsedPayload.success) {
    throw new Error(parsedPayload.error.issues[0]?.message ?? "Recipe rescale failed.");
  }

  const formIngredients = enrichIngredientMetadata(parsedPayload.data.ingredients, recipe);
  const scaled = scaleIngredients(formIngredients, recipe.servings, targetServings);

  await updateRecipe({
    ...parsedPayload.data,
    userId,
    ingredients: scaled.ingredients.map((ingredient) => ({
      id: ingredient.id,
      quantity: ingredient.quantity ?? undefined,
      unit: ingredient.unit ?? undefined,
      ingredientName: ingredient.ingredientName,
      preparationNote: ingredient.preparationNote ?? undefined,
      optional: ingredient.optional,
      confidence: ingredient.confidence ?? null,
      warnings: ingredient.warnings
    })),
    steps: enrichStepMetadata(parsedPayload.data.steps, recipe)
  });

  revalidatePath(`/recipes/${recipe.id}/review`);
  redirect(`/recipes/${recipe.id}/review?scaledFrom=${recipe.servings}&scaledTo=${targetServings}&warnings=${encodeURIComponent(scaled.warnings.join("|"))}`);
}
