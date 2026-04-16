import type { Recipe } from "@/schemas/recipe";

export type ExtractedReelPayload = {
  sourceUrl: string;
  titleHint?: string;
  descriptionHint?: string;
  rawText: string;
  extractionConfidence: number;
  warnings: string[];
};

export interface ReelExtractor {
  readonly provider: string;
  extract(sourceUrl: string): Promise<ExtractedReelPayload>;
}

export type RecipeDraft = Omit<Recipe, "id" | "createdAt" | "updatedAt">;
