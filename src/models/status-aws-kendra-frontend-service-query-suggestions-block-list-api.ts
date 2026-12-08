import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the block list. When the value is ACTIVE, the block list is ready for use.
 */
export const StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Deleting: "DELETING",
  Updating: "UPDATING",
  ActiveButUpdateFailed: "ACTIVE_BUT_UPDATE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi =
  | (typeof StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi)[keyof typeof StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi]
  | (string & {});

export const statusAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema: EnumSchema<StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi> =
  s.enumOf<StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi>(
    StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi,
  );
