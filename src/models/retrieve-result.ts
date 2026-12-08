import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrieveResultItemSchema, type RetrieveResultItem } from "./retrieve-result-item.js";

export type RetrieveResult = {
  /**
   * The identifier of query used for the search. You also use QueryId to identify the search when
   * using the Submitfeedback API.
   */
  queryId?: string;
  /** The results of the retrieved relevant passages for the search. */
  resultItems?: RetrieveResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveResultSchema: Schema<RetrieveResult> = s.object<RetrieveResult>(
  {
    queryId: s.optional(s.string()),
    resultItems: s.optional(s.array(s.lazy(() => retrieveResultItemSchema))),
    _keysMap: {
      queryId: "QueryId",
      resultItems: "ResultItems",
    },
  },
  { additionalProperties: s.json() },
);
