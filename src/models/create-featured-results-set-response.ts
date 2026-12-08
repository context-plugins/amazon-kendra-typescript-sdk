import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featuredResultsSetSchema, type FeaturedResultsSet } from "./featured-results-set.js";

export type CreateFeaturedResultsSetResponse = {
  featuredResultsSet?: FeaturedResultsSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFeaturedResultsSetResponseSchema: Schema<CreateFeaturedResultsSetResponse> =
  s.object<CreateFeaturedResultsSetResponse>(
    {
      featuredResultsSet: s.optional(s.lazy(() => featuredResultsSetSchema)),
      _keysMap: {
        featuredResultsSet: "FeaturedResultsSet",
      },
    },
    { additionalProperties: s.json() },
  );
