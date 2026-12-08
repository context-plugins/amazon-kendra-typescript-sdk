import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the set of featured results. When the value is ACTIVE, featured results are
 * ready for use. You can still configure your settings before setting the status to ACTIVE. You can
 * set the status to ACTIVE or INACTIVE using the UpdateFeaturedResultsSet API. The queries you
 * specify for featured results must be unique per featured results set for each index, whether the
 * status is ACTIVE or INACTIVE.
 */
export const StatusAwsKendraFrontendServiceFeaturedResultsSetApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAwsKendraFrontendServiceFeaturedResultsSetApi =
  | (typeof StatusAwsKendraFrontendServiceFeaturedResultsSetApi)[keyof typeof StatusAwsKendraFrontendServiceFeaturedResultsSetApi]
  | (string & {});

export const statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema: EnumSchema<StatusAwsKendraFrontendServiceFeaturedResultsSetApi> =
  s.enumOf<StatusAwsKendraFrontendServiceFeaturedResultsSetApi>(
    StatusAwsKendraFrontendServiceFeaturedResultsSetApi,
  );
