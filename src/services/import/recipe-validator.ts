import { recipeSchema } from "@/schemas/recipe";

export class RecipeValidator {
  validate(recipe: unknown) {
    return recipeSchema.omit({ id: true, createdAt: true, updatedAt: true }).parse(recipe);
  }
}
