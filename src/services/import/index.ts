import { env } from "@/lib/env";
import { MockInstagramExtractor } from "@/services/import/extractors/mock-instagram-extractor";
import { PlaceholderInstagramExtractor } from "@/services/import/extractors/placeholder-instagram-extractor";
import { RecipeNormalizer } from "@/services/import/recipe-normalizer";
import { RecipeValidator } from "@/services/import/recipe-validator";
import type { ReelExtractor } from "@/services/import/types";

export function getInstagramExtractor(): ReelExtractor {
  return env.RECIPELENS_EXTRACTOR_PROVIDER === "placeholder"
    ? new PlaceholderInstagramExtractor()
    : new MockInstagramExtractor();
}

export function createImportPipeline() {
  return {
    extractor: getInstagramExtractor(),
    normalizer: new RecipeNormalizer(),
    validator: new RecipeValidator()
  };
}
