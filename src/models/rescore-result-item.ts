import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RescoreResultItem = {
  /** The identifier of the document from the search service. */
  documentId?: string;
  /** The relevancy score or rank that Amazon Kendra Intelligent Ranking gives to the result. */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rescoreResultItemSchema: Schema<RescoreResultItem> = s.object<RescoreResultItem>(
  {
    documentId: s.optional(s.string()),
    score: s.optional(s.float64()),
    _keysMap: {
      documentId: "DocumentId",
      score: "Score",
    },
  },
  { additionalProperties: s.json() },
);
