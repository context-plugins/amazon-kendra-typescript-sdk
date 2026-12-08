import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current processing status of your Amazon Kendra experience. When the status is ACTIVE, your
 * Amazon Kendra experience is ready to use. When the status is FAILED, the ErrorMessage field
 * contains the reason that this failed.
 */
export const StatusAwsKendraFrontendServiceExperienceApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusAwsKendraFrontendServiceExperienceApi =
  | (typeof StatusAwsKendraFrontendServiceExperienceApi)[keyof typeof StatusAwsKendraFrontendServiceExperienceApi]
  | (string & {});

export const statusAwsKendraFrontendServiceExperienceApiSchema: EnumSchema<StatusAwsKendraFrontendServiceExperienceApi> =
  s.enumOf<StatusAwsKendraFrontendServiceExperienceApi>(StatusAwsKendraFrontendServiceExperienceApi);
