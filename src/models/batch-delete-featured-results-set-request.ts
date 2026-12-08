import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteFeaturedResultsSetRequest = {
  /** The identifier of the index used for featuring results. */
  indexId: string;
  /** The identifiers of the featured results sets that you want to delete. */
  featuredResultsSetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteFeaturedResultsSetRequestSchema: Schema<BatchDeleteFeaturedResultsSetRequest> =
  s.object<BatchDeleteFeaturedResultsSetRequest>(
    {
      indexId: s.string(),
      featuredResultsSetIds: s.array(s.string()),
      _keysMap: {
        indexId: "IndexId",
        featuredResultsSetIds: "FeaturedResultsSetIds",
      },
    },
    { additionalProperties: s.json() },
  );
