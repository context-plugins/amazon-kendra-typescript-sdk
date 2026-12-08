import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relevanceValueSchema, type RelevanceValue } from "./relevance-value.js";

export type RelevanceFeedback = {
  /** The identifier of the search result that the user provided relevance feedback for. */
  resultId: string;
  /** Whether the document was relevant or not relevant to the search. */
  relevanceValue: RelevanceValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relevanceFeedbackSchema: Schema<RelevanceFeedback> = s.object<RelevanceFeedback>(
  {
    resultId: s.string(),
    relevanceValue: relevanceValueSchema,
    _keysMap: {
      resultId: "ResultId",
      relevanceValue: "RelevanceValue",
    },
  },
  { additionalProperties: s.json() },
);
