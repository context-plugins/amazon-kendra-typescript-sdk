import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
  type StatusAwsKendraFrontendServiceFeaturedResultsSetApi,
} from "./status-aws-kendra-frontend-service-featured-results-set-api.js";

export type FeaturedResultsSetSummary = {
  /** The identifier of the set of featured results. */
  featuredResultsSetId?: string;
  /** The name for the set of featured results. */
  featuredResultsSetName?: string;
  /**
   * The current status of the set of featured results. When the value is ACTIVE, featured results
   * are ready for use. You can still configure your settings before setting the status to ACTIVE.
   * You can set the status to ACTIVE or INACTIVE using the UpdateFeaturedResultsSet API. The
   * queries you specify for featured results must be unique per featured results set for each
   * index, whether the status is ACTIVE or INACTIVE.
   */
  status?: StatusAwsKendraFrontendServiceFeaturedResultsSetApi;
  /** The Unix timestamp when the set of featured results was last updated. */
  lastUpdatedTimestamp?: number;
  /** The Unix timestamp when the set of featured results was created. */
  creationTimestamp?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuredResultsSetSummarySchema: Schema<FeaturedResultsSetSummary> =
  s.object<FeaturedResultsSetSummary>(
    {
      featuredResultsSetId: s.optional(s.string()),
      featuredResultsSetName: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema)),
      lastUpdatedTimestamp: s.optional(s.int()),
      creationTimestamp: s.optional(s.int()),
      _keysMap: {
        featuredResultsSetId: "FeaturedResultsSetId",
        featuredResultsSetName: "FeaturedResultsSetName",
        status: "Status",
        lastUpdatedTimestamp: "LastUpdatedTimestamp",
        creationTimestamp: "CreationTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
