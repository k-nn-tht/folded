import type { ExtractedReelPayload, ReelExtractor } from "@/services/import/types";

const mockReelLibrary: Record<string, ExtractedReelPayload> = {
  default: {
    sourceUrl: "https://www.instagram.com/reel/C_mock_shakshuka/",
    titleHint: "Skillet Shakshuka",
    descriptionHint: "Eggs simmered in a spiced tomato sauce.",
    rawText:
      "Skillet shakshuka. Makes 2 servings. 2 tbsp olive oil, 1 diced onion, 1 red pepper, 3 garlic cloves, 1 tsp cumin, 1/2 tsp paprika, 1 can crushed tomatoes, 4 eggs, parsley. Saute vegetables, add spices and tomatoes, simmer, crack eggs in, cover until set.",
    extractionConfidence: 0.93,
    warnings: ["Parsley quantity not specified"]
  }
};

export class MockInstagramExtractor implements ReelExtractor {
  readonly provider = "mock";

  async extract(sourceUrl: string): Promise<ExtractedReelPayload> {
    return {
      ...(mockReelLibrary[sourceUrl] ?? mockReelLibrary.default),
      sourceUrl
    };
  }
}
