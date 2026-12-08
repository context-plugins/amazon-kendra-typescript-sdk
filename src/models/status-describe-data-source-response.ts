import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the data source connector. When the status is ACTIVE the data source is
 * ready to use. When the status is FAILED, the ErrorMessage field contains the reason that the data
 * source failed.
 */
export const StatusDescribeDataSourceResponse = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Failed: "FAILED",
  Updating: "UPDATING",
  Active: "ACTIVE",
} as const;
export type StatusDescribeDataSourceResponse =
  | (typeof StatusDescribeDataSourceResponse)[keyof typeof StatusDescribeDataSourceResponse]
  | (string & {});

export const statusDescribeDataSourceResponseSchema: EnumSchema<StatusDescribeDataSourceResponse> =
  s.enumOf<StatusDescribeDataSourceResponse>(StatusDescribeDataSourceResponse);
