import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experiencesSummarySchema, type ExperiencesSummary } from "./experiences-summary.js";

export type ListExperiencesResponse = {
  /** An array of summary information for one or more Amazon Kendra experiences. */
  summaryItems?: ExperiencesSummary[];
  /**
   * If the response is truncated, Amazon Kendra returns this token, which you can use in a later
   * request to retrieve the next set of Amazon Kendra experiences.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperiencesResponseSchema: Schema<ListExperiencesResponse> =
  s.object<ListExperiencesResponse>(
    {
      summaryItems: s.optional(s.array(s.lazy(() => experiencesSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaryItems: "SummaryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
