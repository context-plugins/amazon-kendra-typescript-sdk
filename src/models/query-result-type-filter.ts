import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the type of query result or response. Only results for the specified type are returned. */
export const QueryResultTypeFilter = {
  Document: "DOCUMENT",
  QuestionAnswer: "QUESTION_ANSWER",
  Answer: "ANSWER",
} as const;
export type QueryResultTypeFilter =
  | (typeof QueryResultTypeFilter)[keyof typeof QueryResultTypeFilter]
  | (string & {});

export const queryResultTypeFilterSchema: EnumSchema<QueryResultTypeFilter> =
  s.enumOf<QueryResultTypeFilter>(QueryResultTypeFilter);
