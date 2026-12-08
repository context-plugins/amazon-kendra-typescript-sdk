import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thesaurusSummarySchema, type ThesaurusSummary } from "./thesaurus-summary.js";

export type ListThesauriResponse = {
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of thesauri.
   */
  nextToken?: string;
  /** An array of summary information for a thesaurus or multiple thesauri. */
  thesaurusSummaryItems?: ThesaurusSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThesauriResponseSchema: Schema<ListThesauriResponse> = s.object<ListThesauriResponse>(
  {
    nextToken: s.optional(s.string()),
    thesaurusSummaryItems: s.optional(s.array(s.lazy(() => thesaurusSummarySchema))),
    _keysMap: {
      nextToken: "NextToken",
      thesaurusSummaryItems: "ThesaurusSummaryItems",
    },
  },
  { additionalProperties: s.json() },
);
