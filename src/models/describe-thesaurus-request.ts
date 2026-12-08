import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeThesaurusRequest = {
  /** The identifier of the thesaurus you want to get information on. */
  id: string;
  /** The identifier of the index for the thesaurus. */
  indexId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeThesaurusRequestSchema: Schema<DescribeThesaurusRequest> =
  s.object<DescribeThesaurusRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
      },
    },
    { additionalProperties: s.json() },
  );
