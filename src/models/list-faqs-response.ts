import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { faqSummarySchema, type FaqSummary } from "./faq-summary.js";

export type ListFaqsResponse = {
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of FAQs.
   */
  nextToken?: string;
  /** Summary information about the FAQs for a specified index. */
  faqSummaryItems?: FaqSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFaqsResponseSchema: Schema<ListFaqsResponse> = s.object<ListFaqsResponse>(
  {
    nextToken: s.optional(s.string()),
    faqSummaryItems: s.optional(s.array(s.lazy(() => faqSummarySchema))),
    _keysMap: {
      nextToken: "NextToken",
      faqSummaryItems: "FaqSummaryItems",
    },
  },
  { additionalProperties: s.json() },
);
