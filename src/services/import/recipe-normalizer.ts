import { recipeSchema, type Recipe } from "@/schemas/recipe";
import type { ExtractedReelPayload } from "@/services/import/types";

type IngredientSeed = {
  quantity?: string;
  unit?: string;
  ingredientName: string;
  preparationNote?: string;
  optional?: boolean;
  warnings?: string[];
};

function buildIngredient(id: string, ingredient: IngredientSeed, confidence: number) {
  return {
    id,
    quantity: ingredient.quantity ?? null,
    unit: ingredient.unit ?? null,
    ingredientName: ingredient.ingredientName,
    preparationNote: ingredient.preparationNote ?? null,
    optional: ingredient.optional ?? false,
    confidence,
    warnings: ingredient.warnings ?? []
  };
}

export class RecipeNormalizer {
  async normalize(payload: ExtractedReelPayload): Promise<Omit<Recipe, "id" | "createdAt" | "updatedAt">> {
    const lowerText = payload.rawText.toLowerCase();

    const baseRecipe =
      lowerText.includes("shakshuka")
        ? {
            sourceUrl: payload.sourceUrl,
            sourcePlatform: "instagram" as const,
            title: payload.titleHint ?? "Skillet Shakshuka",
            description: payload.descriptionHint ?? "Eggs poached in a simmered tomato sauce.",
            servings: 2,
            ingredients: [
              buildIngredient("draft-ing-1", { quantity: "2", unit: "tbsp", ingredientName: "olive oil" }, 0.96),
              buildIngredient("draft-ing-2", { quantity: "1", ingredientName: "onion", preparationNote: "diced" }, 0.9),
              buildIngredient("draft-ing-3", { quantity: "1", ingredientName: "red bell pepper", preparationNote: "diced" }, 0.89),
              buildIngredient("draft-ing-4", { quantity: "3", unit: "cloves", ingredientName: "garlic", preparationNote: "minced" }, 0.93),
              buildIngredient("draft-ing-5", { quantity: "1", unit: "tsp", ingredientName: "ground cumin" }, 0.91),
              buildIngredient("draft-ing-6", { quantity: "1/2", unit: "tsp", ingredientName: "smoked paprika" }, 0.88),
              buildIngredient("draft-ing-7", { quantity: "1", unit: "can", ingredientName: "crushed tomatoes" }, 0.94),
              buildIngredient("draft-ing-8", { quantity: "4", ingredientName: "eggs" }, 0.95),
              buildIngredient(
                "draft-ing-9",
                { ingredientName: "parsley", warnings: ["Quantity not extracted"] },
                0.54
              )
            ],
            steps: [
              {
                id: "draft-step-1",
                stepNumber: 1,
                instruction: "Saute the onion and red pepper in olive oil until softened.",
                confidence: 0.92
              },
              {
                id: "draft-step-2",
                stepNumber: 2,
                instruction: "Add garlic and spices, then stir in tomatoes and simmer.",
                confidence: 0.91
              },
              {
                id: "draft-step-3",
                stepNumber: 3,
                instruction: "Crack eggs into the sauce, cover, and cook until the whites set.",
                confidence: 0.9
              },
              {
                id: "draft-step-4",
                stepNumber: 4,
                instruction: "Finish with parsley and serve warm.",
                confidence: 0.74
              }
            ],
            notes: ["Serve with toasted bread or pita."],
            extractionConfidence: payload.extractionConfidence,
            warnings: payload.warnings,
            rawExtractedText: payload.rawText
          }
        : {
            sourceUrl: payload.sourceUrl,
            sourcePlatform: "instagram" as const,
            title: payload.titleHint ?? "Imported Instagram Recipe",
            description: payload.descriptionHint ?? "Generated from extracted Reel text.",
            servings: 2,
            ingredients: [
              buildIngredient("draft-ing-1", { quantity: "8", unit: "oz", ingredientName: "pasta" }, 0.82),
              buildIngredient("draft-ing-2", { quantity: "2", unit: "tbsp", ingredientName: "olive oil" }, 0.85),
              buildIngredient("draft-ing-3", { quantity: "3", unit: "cloves", ingredientName: "garlic" }, 0.8),
              buildIngredient("draft-ing-4", { quantity: "1", unit: "can", ingredientName: "crushed tomatoes" }, 0.87),
              buildIngredient("draft-ing-5", { quantity: "1/2", unit: "cup", ingredientName: "cream" }, 0.83)
            ],
            steps: [
              {
                id: "draft-step-1",
                stepNumber: 1,
                instruction: "Prep the core ingredients from the extracted text.",
                confidence: 0.72
              },
              {
                id: "draft-step-2",
                stepNumber: 2,
                instruction: "Cook the recipe following the Reel sequence, adjusting as needed.",
                confidence: 0.63
              }
            ],
            notes: ["Review imported details carefully before saving."],
            extractionConfidence: payload.extractionConfidence,
            warnings: payload.warnings,
            rawExtractedText: payload.rawText
          };

    return recipeSchema.omit({ id: true, createdAt: true, updatedAt: true }).parse(baseRecipe);
  }
}
