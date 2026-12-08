import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the FAQ. It is ready to use when the status is ACTIVE. */
export const StatusAwsKendraFrontendServiceFaqsApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusAwsKendraFrontendServiceFaqsApi =
  | (typeof StatusAwsKendraFrontendServiceFaqsApi)[keyof typeof StatusAwsKendraFrontendServiceFaqsApi]
  | (string & {});

export const statusAwsKendraFrontendServiceFaqsApiSchema: EnumSchema<StatusAwsKendraFrontendServiceFaqsApi> =
  s.enumOf<StatusAwsKendraFrontendServiceFaqsApi>(StatusAwsKendraFrontendServiceFaqsApi);
