import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the status of query suggestions settings is currently ACTIVE or UPDATING. Active means
 * the current settings apply and Updating means your changed settings are in the process of
 * applying.
 */
export const StatusDescribeQuerySuggestionsConfigResponse = {
  Active: "ACTIVE",
  Updating: "UPDATING",
} as const;
export type StatusDescribeQuerySuggestionsConfigResponse =
  | (typeof StatusDescribeQuerySuggestionsConfigResponse)[keyof typeof StatusDescribeQuerySuggestionsConfigResponse]
  | (string & {});

export const statusDescribeQuerySuggestionsConfigResponseSchema: EnumSchema<StatusDescribeQuerySuggestionsConfigResponse> =
  s.enumOf<StatusDescribeQuerySuggestionsConfigResponse>(StatusDescribeQuerySuggestionsConfigResponse);
