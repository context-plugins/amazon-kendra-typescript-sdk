import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the index. When the value is ACTIVE, the index is ready for use. If the
 * Status field value is FAILED, the ErrorMessage field contains a message that explains why.
 */
export const StatusAwsKendraFrontendServiceIndexesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
  Updating: "UPDATING",
  SystemUpdating: "SYSTEM_UPDATING",
} as const;
export type StatusAwsKendraFrontendServiceIndexesApi =
  | (typeof StatusAwsKendraFrontendServiceIndexesApi)[keyof typeof StatusAwsKendraFrontendServiceIndexesApi]
  | (string & {});

export const statusAwsKendraFrontendServiceIndexesApiSchema: EnumSchema<StatusAwsKendraFrontendServiceIndexesApi> =
  s.enumOf<StatusAwsKendraFrontendServiceIndexesApi>(StatusAwsKendraFrontendServiceIndexesApi);
