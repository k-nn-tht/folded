import type { Ingredient } from "@/schemas/recipe";
import { formatFraction, parseFraction } from "@/lib/fractions";

export type ScalingResult = {
  ingredients: Ingredient[];
  warnings: string[];
};

export function scaleIngredients(
  ingredients: Ingredient[],
  currentServings: number,
  targetServings: number
): ScalingResult {
  const factor = targetServings / currentServings;
  const warnings: string[] = [];

  const scaledIngredients = ingredients.map((ingredient) => {
    if (!ingredient.quantity) {
      warnings.push(`${ingredient.ingredientName}: quantity missing, left unchanged.`);
      return ingredient;
    }

    const parsedQuantity = parseFraction(ingredient.quantity);

    if (parsedQuantity === null) {
      warnings.push(`${ingredient.ingredientName}: non-numeric quantity "${ingredient.quantity}" left unchanged.`);
      return {
        ...ingredient,
        warnings: [...ingredient.warnings, "Non-numeric quantity could not be rescaled"]
      };
    }

    const scaledQuantity = parsedQuantity * factor;

    return {
      ...ingredient,
      quantity: formatFraction(scaledQuantity)
    };
  });

  return {
    ingredients: scaledIngredients,
    warnings
  };
}
