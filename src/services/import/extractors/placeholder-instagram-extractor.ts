import type { ExtractedReelPayload, ReelExtractor } from "@/services/import/types";

export class PlaceholderInstagramExtractor implements ReelExtractor {
  readonly provider = "placeholder";

  async extract(sourceUrl: string): Promise<ExtractedReelPayload> {
    void sourceUrl;

    throw new Error(
      "PlaceholderInstagramExtractor is not connected to a real ingestion provider yet. TODO: wire a compliant Instagram extraction workflow here."
    );
  }
}
