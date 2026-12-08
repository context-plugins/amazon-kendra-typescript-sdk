import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can set the status to ACTIVE or INACTIVE. When the value is ACTIVE, featured results are
 * ready for use. You can still configure your settings before setting the status to ACTIVE. The
 * queries you specify for featured results must be unique per featured results set for each index,
 * whether the status is ACTIVE or INACTIVE.
 */
export const StatusUpdateFeaturedResultsSetRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusUpdateFeaturedResultsSetRequest =
  | (typeof StatusUpdateFeaturedResultsSetRequest)[keyof typeof StatusUpdateFeaturedResultsSetRequest]
  | (string & {});

export const statusUpdateFeaturedResultsSetRequestSchema: EnumSchema<StatusUpdateFeaturedResultsSetRequest> =
  s.enumOf<StatusUpdateFeaturedResultsSetRequest>(StatusUpdateFeaturedResultsSetRequest);
