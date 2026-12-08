import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the thesaurus. When the value is ACTIVE, queries are able to use the
 * thesaurus. If the Status field value is FAILED, the ErrorMessage field provides more information.
 * If the status is ACTIVE_BUT_UPDATE_FAILED, it means that Amazon Kendra could not ingest the new
 * thesaurus file. The old thesaurus file is still active.
 */
export const StatusAwsKendraFrontendServiceThesaurusApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Updating: "UPDATING",
  ActiveButUpdateFailed: "ACTIVE_BUT_UPDATE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusAwsKendraFrontendServiceThesaurusApi =
  | (typeof StatusAwsKendraFrontendServiceThesaurusApi)[keyof typeof StatusAwsKendraFrontendServiceThesaurusApi]
  | (string & {});

export const statusAwsKendraFrontendServiceThesaurusApiSchema: EnumSchema<StatusAwsKendraFrontendServiceThesaurusApi> =
  s.enumOf<StatusAwsKendraFrontendServiceThesaurusApi>(StatusAwsKendraFrontendServiceThesaurusApi);
