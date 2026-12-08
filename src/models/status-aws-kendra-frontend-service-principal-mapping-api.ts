import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current processing status of actions for mapping users to their groups. The status can be
 * either PROCESSING, SUCCEEDED, DELETING, DELETED, or FAILED.
 */
export const StatusAwsKendraFrontendServicePrincipalMappingApi = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Processing: "PROCESSING",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StatusAwsKendraFrontendServicePrincipalMappingApi =
  | (typeof StatusAwsKendraFrontendServicePrincipalMappingApi)[keyof typeof StatusAwsKendraFrontendServicePrincipalMappingApi]
  | (string & {});

export const statusAwsKendraFrontendServicePrincipalMappingApiSchema: EnumSchema<StatusAwsKendraFrontendServicePrincipalMappingApi> =
  s.enumOf<StatusAwsKendraFrontendServicePrincipalMappingApi>(
    StatusAwsKendraFrontendServicePrincipalMappingApi,
  );
