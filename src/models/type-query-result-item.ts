import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of document within the response. For example, a response could include a question-answer
 * that's relevant to the query.
 */
export const TypeQueryResultItem = {
  Document: "DOCUMENT",
  QuestionAnswer: "QUESTION_ANSWER",
  Answer: "ANSWER",
} as const;
export type TypeQueryResultItem =
  | (typeof TypeQueryResultItem)[keyof typeof TypeQueryResultItem]
  | (string & {});

export const typeQueryResultItemSchema: EnumSchema<TypeQueryResultItem> =
  s.enumOf<TypeQueryResultItem>(TypeQueryResultItem);
