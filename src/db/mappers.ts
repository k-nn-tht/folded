import type { Ingredient, ImportJob, Recipe, Step } from "@/schemas/recipe";
import { importJobSchema, ingredientSchema, recipeSchema, stepSchema } from "@/schemas/recipe";

export function mapIngredient(record: {
  id: string;
  quantity: string | null;
  unit: string | null;
  ingredientName: string;
  preparationNote: string | null;
  optional: boolean;
  confidence: number | null;
  warnings: string[];
}): Ingredient {
  return ingredientSchema.parse(record);
}

export function mapStep(record: {
  id: string;
  stepNumber: number;
  instruction: string;
  confidence: number | null;
}): Step {
  return stepSchema.parse(record);
}

export function mapRecipe(record: {
  id: string;
  sourceUrl: string;
  sourcePlatform: "instagram";
  title: string;
  description: string | null;
  servings: number;
  notes: string[];
  extractionConfidence: number;
  warnings: string[];
  rawExtractedText: string;
  createdAt: Date;
  updatedAt: Date;
  ingredients: Array<{
    id: string;
    quantity: string | null;
    unit: string | null;
    ingredientName: string;
    preparationNote: string | null;
    optional: boolean;
    confidence: number | null;
    warnings: string[];
  }>;
  steps: Array<{
    id: string;
    stepNumber: number;
    instruction: string;
    confidence: number | null;
  }>;
}): Recipe {
  return recipeSchema.parse({
    ...record,
    ingredients: record.ingredients.map(mapIngredient),
    steps: record.steps.map(mapStep)
  });
}

export function mapImportJob(record: {
  id: string;
  sourceUrl: string;
  sourcePlatform: "instagram";
  status: "queued" | "extracting" | "normalizing" | "review_needed" | "failed" | "complete";
  extractorProvider: string;
  extractedText: string | null;
  extractionConfidence: number | null;
  warnings: string[];
  errorMessage: string | null;
  recipeId: string | null;
  statusTimeline: unknown;
  createdAt: Date;
  updatedAt: Date;
}): ImportJob {
  return importJobSchema.parse({
    ...record,
    statusTimeline: Array.isArray(record.statusTimeline) ? record.statusTimeline : []
  });
}
