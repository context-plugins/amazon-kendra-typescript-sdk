import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteFeaturedResultsSetErrorSchema,
  type BatchDeleteFeaturedResultsSetError,
} from "./batch-delete-featured-results-set-error.js";

export type BatchDeleteFeaturedResultsSetResponse = {
  /**
   * The list of errors for the featured results set IDs, explaining why they couldn't be removed
   * from the index.
   */
  errors: BatchDeleteFeaturedResultsSetError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteFeaturedResultsSetResponseSchema: Schema<BatchDeleteFeaturedResultsSetResponse> =
  s.object<BatchDeleteFeaturedResultsSetResponse>(
    {
      errors: s.array(s.lazy(() => batchDeleteFeaturedResultsSetErrorSchema)),
      _keysMap: {
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
