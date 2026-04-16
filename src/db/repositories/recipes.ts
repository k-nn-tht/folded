import { prisma } from "@/db/prisma";
import { mapRecipe } from "@/db/mappers";
import type { UpdateRecipeInput } from "@/schemas/recipe";

const recipeInclude = {
  ingredients: {
    orderBy: { sortOrder: "asc" }
  },
  steps: {
    orderBy: { stepNumber: "asc" }
  }
} as const;

export async function createRecipeFromDraft(input: {
  userId: string;
  importJobId: string;
  recipe: {
    sourceUrl: string;
    sourcePlatform: "instagram";
    title: string;
    description?: string | null;
    servings: number;
    notes: string[];
    extractionConfidence: number;
    warnings: string[];
    rawExtractedText: string;
    ingredients: Array<{
      quantity?: string | null;
      unit?: string | null;
      ingredientName: string;
      preparationNote?: string | null;
      optional: boolean;
      confidence?: number | null;
      warnings?: string[];
    }>;
    steps: Array<{
      stepNumber: number;
      instruction: string;
      confidence?: number | null;
    }>;
  };
}) {
  const created = await prisma.recipe.create({
    data: {
      userId: input.userId,
      importJobId: input.importJobId,
      sourceUrl: input.recipe.sourceUrl,
      sourcePlatform: "instagram",
      title: input.recipe.title,
      description: input.recipe.description,
      servings: input.recipe.servings,
      notes: input.recipe.notes,
      extractionConfidence: input.recipe.extractionConfidence,
      warnings: input.recipe.warnings,
      rawExtractedText: input.recipe.rawExtractedText,
      ingredients: {
        create: input.recipe.ingredients.map((ingredient, index) => ({
          sortOrder: index + 1,
          quantity: ingredient.quantity ?? null,
          unit: ingredient.unit ?? null,
          ingredientName: ingredient.ingredientName,
          preparationNote: ingredient.preparationNote ?? null,
          optional: ingredient.optional,
          confidence: ingredient.confidence ?? null,
          warnings: ingredient.warnings ?? []
        }))
      },
      steps: {
        create: input.recipe.steps.map((step) => ({
          stepNumber: step.stepNumber,
          instruction: step.instruction,
          confidence: step.confidence ?? null
        }))
      }
    },
    include: recipeInclude
  });

  return mapRecipe(created);
}

export async function getRecentRecipesByUser(userId: string) {
  const recipes = await prisma.recipe.findMany({
    where: { userId },
    include: recipeInclude,
    orderBy: { updatedAt: "desc" },
    take: 12
  });

  return recipes.map(mapRecipe);
}

export async function getRecipeById(recipeId: string, userId: string) {
  const recipe = await prisma.recipe.findFirstOrThrow({
    where: { id: recipeId, userId },
    include: recipeInclude
  });

  return mapRecipe(recipe);
}

export async function updateRecipe(input: UpdateRecipeInput & { userId: string }) {
  await prisma.recipe.findFirstOrThrow({
    where: {
      id: input.id,
      userId: input.userId
    },
    select: { id: true }
  });

  const updated = await prisma.recipe.update({
    where: { id: input.id },
    data: {
      title: input.title,
      description: input.description || null,
      servings: input.servings,
      notes: input.notes,
      ingredients: {
        deleteMany: {}
      },
      steps: {
        deleteMany: {}
      }
    }
  });

  await prisma.ingredient.createMany({
    data: input.ingredients.map((ingredient, index) => ({
      recipeId: input.id,
      sortOrder: index + 1,
      quantity: ingredient.quantity || null,
      unit: ingredient.unit || null,
      ingredientName: ingredient.ingredientName,
      preparationNote: ingredient.preparationNote || null,
      optional: ingredient.optional,
      confidence: ingredient.confidence ?? null,
      warnings: ingredient.warnings ?? []
    }))
  });

  await prisma.step.createMany({
    data: input.steps.map((step) => ({
      recipeId: input.id,
      stepNumber: step.stepNumber,
      instruction: step.instruction,
      confidence: step.confidence ?? null
    }))
  });

  const recipe = await prisma.recipe.findUniqueOrThrow({
    where: { id: updated.id },
    include: recipeInclude
  });

  return mapRecipe(recipe);
}
