import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FaqStatistics = {
  /** The total number of FAQ questions and answers for an index. */
  indexedQuestionAnswersCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const faqStatisticsSchema: Schema<FaqStatistics> = s.object<FaqStatistics>(
  {
    indexedQuestionAnswersCount: s.int(),
    _keysMap: {
      indexedQuestionAnswersCount: "IndexedQuestionAnswersCount",
    },
  },
  { additionalProperties: s.json() },
);
