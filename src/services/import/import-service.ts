import { createImportPipeline } from "@/services/import";
import { createImportJobRecord, updateImportJobStatus } from "@/db/repositories/import-jobs";
import { createRecipeFromDraft } from "@/db/repositories/recipes";

export async function runImportPipeline(input: { userId: string; sourceUrl: string }) {
  const pipeline = createImportPipeline();

  const job = await createImportJobRecord({
    userId: input.userId,
    sourceUrl: input.sourceUrl,
    extractorProvider: pipeline.extractor.provider
  });

  try {
    await updateImportJobStatus(job.id, "extracting", "Extractor selected and import started.");
    const extracted = await pipeline.extractor.extract(input.sourceUrl);

    await updateImportJobStatus(job.id, "normalizing", "Raw Reel text extracted.", {
      extractedText: extracted.rawText,
      extractionConfidence: extracted.extractionConfidence,
      warnings: extracted.warnings
    });

    const normalized = await pipeline.normalizer.normalize(extracted);
    const validated = pipeline.validator.validate(normalized);

    const recipe = await createRecipeFromDraft({
      userId: input.userId,
      importJobId: job.id,
      recipe: {
        ...validated,
        ingredients: validated.ingredients.map((ingredient) => ({
          quantity: ingredient.quantity ?? undefined,
          unit: ingredient.unit ?? undefined,
          ingredientName: ingredient.ingredientName,
          preparationNote: ingredient.preparationNote ?? undefined,
          optional: ingredient.optional,
          confidence: ingredient.confidence ?? undefined,
          warnings: ingredient.warnings
        })),
        steps: validated.steps.map((step) => ({
          stepNumber: step.stepNumber,
          instruction: step.instruction,
          confidence: step.confidence ?? undefined
        }))
      }
    });

    await updateImportJobStatus(job.id, "review_needed", "Recipe draft generated and ready for review.", {
      extractedText: validated.rawExtractedText,
      extractionConfidence: validated.extractionConfidence,
      warnings: validated.warnings
    });

    return {
      jobId: job.id,
      recipeId: recipe.id
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Import failed.";

    await updateImportJobStatus(job.id, "failed", "Import pipeline failed.", {
      errorMessage: message
    });

    return {
      jobId: job.id,
      recipeId: null
    };
  }
}
