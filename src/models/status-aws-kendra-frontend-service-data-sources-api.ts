import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source. When the status is ACTIVE the data source is ready to use. */
export const StatusAwsKendraFrontendServiceDataSourcesApi = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Failed: "FAILED",
  Updating: "UPDATING",
  Active: "ACTIVE",
} as const;
export type StatusAwsKendraFrontendServiceDataSourcesApi =
  | (typeof StatusAwsKendraFrontendServiceDataSourcesApi)[keyof typeof StatusAwsKendraFrontendServiceDataSourcesApi]
  | (string & {});

export const statusAwsKendraFrontendServiceDataSourcesApiSchema: EnumSchema<StatusAwsKendraFrontendServiceDataSourcesApi> =
  s.enumOf<StatusAwsKendraFrontendServiceDataSourcesApi>(StatusAwsKendraFrontendServiceDataSourcesApi);
