import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeQuerySuggestionsConfigRequest = {
  /** The identifier of the index with query suggestions that you want to get information on. */
  indexId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQuerySuggestionsConfigRequestSchema: Schema<DescribeQuerySuggestionsConfigRequest> =
  s.object<DescribeQuerySuggestionsConfigRequest>(
    {
      indexId: s.string(),
      _keysMap: {
        indexId: "IndexId",
      },
    },
    { additionalProperties: s.json() },
  );
