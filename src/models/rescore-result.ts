import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rescoreResultItemSchema, type RescoreResultItem } from "./rescore-result-item.js";

export type RescoreResult = {
  /**
   * The identifier associated with the scores that Amazon Kendra Intelligent Ranking gives to the
   * results. Amazon Kendra Intelligent Ranking rescores or re-ranks the results for the search
   * service.
   */
  rescoreId?: string;
  /**
   * A list of result items for documents with new relevancy scores. The results are in descending
   * order.
   */
  resultItems?: RescoreResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rescoreResultSchema: Schema<RescoreResult> = s.object<RescoreResult>(
  {
    rescoreId: s.optional(s.string()),
    resultItems: s.optional(s.array(s.lazy(() => rescoreResultItemSchema))),
    _keysMap: {
      rescoreId: "RescoreId",
      resultItems: "ResultItems",
    },
  },
  { additionalProperties: s.json() },
);
