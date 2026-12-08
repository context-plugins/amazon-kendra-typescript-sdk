import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experienceEntitiesSummarySchema,
  type ExperienceEntitiesSummary,
} from "./experience-entities-summary.js";

export type ListExperienceEntitiesResponse = {
  /** An array of summary information for one or more users or groups. */
  summaryItems?: ExperienceEntitiesSummary[];
  /**
   * If the response is truncated, Amazon Kendra returns this token, which you can use in a later
   * request to retrieve the next set of users or groups.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperienceEntitiesResponseSchema: Schema<ListExperienceEntitiesResponse> =
  s.object<ListExperienceEntitiesResponse>(
    {
      summaryItems: s.optional(s.array(s.lazy(() => experienceEntitiesSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaryItems: "SummaryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
