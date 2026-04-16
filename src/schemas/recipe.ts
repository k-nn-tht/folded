import { z } from "zod";

export const sourcePlatformSchema = z.literal("instagram");
export const importStatusSchema = z.enum([
  "queued",
  "extracting",
  "normalizing",
  "review_needed",
  "failed",
  "complete"
]);

export const ingredientSchema = z.object({
  id: z.string(),
  quantity: z.string().trim().min(1).optional().nullable(),
  unit: z.string().trim().min(1).optional().nullable(),
  ingredientName: z.string().trim().min(1),
  preparationNote: z.string().trim().min(1).optional().nullable(),
  optional: z.boolean().default(false),
  confidence: z.number().min(0).max(1).optional().nullable(),
  warnings: z.array(z.string()).default([])
});

export const stepSchema = z.object({
  id: z.string(),
  stepNumber: z.number().int().positive(),
  instruction: z.string().trim().min(1),
  confidence: z.number().min(0).max(1).optional().nullable()
});

export const recipeSchema = z.object({
  id: z.string(),
  sourceUrl: z.string().url(),
  sourcePlatform: sourcePlatformSchema,
  title: z.string().trim().min(1),
  description: z.string().trim().optional().nullable(),
  servings: z.number().int().positive(),
  ingredients: z.array(ingredientSchema).min(1),
  steps: z.array(stepSchema).min(1),
  notes: z.array(z.string()),
  extractionConfidence: z.number().min(0).max(1),
  warnings: z.array(z.string()),
  rawExtractedText: z.string().min(1),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const importTimelineEventSchema = z.object({
  status: importStatusSchema,
  label: z.string(),
  at: z.string().datetime().optional()
});

export const importJobSchema = z.object({
  id: z.string(),
  sourceUrl: z.string().url(),
  sourcePlatform: sourcePlatformSchema,
  status: importStatusSchema,
  extractorProvider: z.string(),
  extractedText: z.string().optional().nullable(),
  extractionConfidence: z.number().min(0).max(1).optional().nullable(),
  warnings: z.array(z.string()),
  errorMessage: z.string().optional().nullable(),
  recipeId: z.string().optional().nullable(),
  statusTimeline: z.array(importTimelineEventSchema).default([]),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const createImportJobInputSchema = z.object({
  sourceUrl: z
    .string()
    .url()
    .refine((value) => value.includes("instagram.com/reel/"), "Use a valid Instagram Reel URL.")
});

export const updateRecipeInputSchema = z.object({
  id: z.string(),
  title: z.string().trim().min(1),
  description: z.string().trim().optional(),
  servings: z.coerce.number().int().positive(),
  notes: z.array(z.string()),
  ingredients: z.array(
    z.object({
      id: z.string(),
      quantity: z.string().optional().nullable(),
      unit: z.string().optional().nullable(),
      ingredientName: z.string().trim().min(1),
      preparationNote: z.string().optional().nullable(),
      optional: z.boolean().default(false),
      confidence: z.number().min(0).max(1).optional().nullable(),
      warnings: z.array(z.string()).optional()
    })
  ),
  steps: z.array(
    z.object({
      id: z.string(),
      stepNumber: z.coerce.number().int().positive(),
      instruction: z.string().trim().min(1),
      confidence: z.number().min(0).max(1).optional().nullable()
    })
  )
});

export type Ingredient = z.infer<typeof ingredientSchema>;
export type Step = z.infer<typeof stepSchema>;
export type Recipe = z.infer<typeof recipeSchema>;
export type ImportJob = z.infer<typeof importJobSchema>;
export type CreateImportJobInput = z.infer<typeof createImportJobInputSchema>;
export type UpdateRecipeInput = z.infer<typeof updateRecipeInputSchema>;
