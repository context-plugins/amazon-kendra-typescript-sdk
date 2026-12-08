import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of document within the featured result response. For example, a response could include a
 * question-answer type that's relevant to the query.
 */
export const TypeFeaturedResultsItem = {
  Document: "DOCUMENT",
  QuestionAnswer: "QUESTION_ANSWER",
  Answer: "ANSWER",
} as const;
export type TypeFeaturedResultsItem =
  | (typeof TypeFeaturedResultsItem)[keyof typeof TypeFeaturedResultsItem]
  | (string & {});

export const typeFeaturedResultsItemSchema: EnumSchema<TypeFeaturedResultsItem> =
  s.enumOf<TypeFeaturedResultsItem>(TypeFeaturedResultsItem);
