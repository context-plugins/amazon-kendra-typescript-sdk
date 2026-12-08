import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFeaturedResultsSetRequest = {
  /** The identifier of the index used for featuring results. */
  indexId: string;
  /** The identifier of the set of featured results that you want to get information on. */
  featuredResultsSetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFeaturedResultsSetRequestSchema: Schema<DescribeFeaturedResultsSetRequest> =
  s.object<DescribeFeaturedResultsSetRequest>(
    {
      indexId: s.string(),
      featuredResultsSetId: s.string(),
      _keysMap: {
        indexId: "IndexId",
        featuredResultsSetId: "FeaturedResultsSetId",
      },
    },
    { additionalProperties: s.json() },
  );
