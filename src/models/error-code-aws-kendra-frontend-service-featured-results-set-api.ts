import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for why the set of featured results couldn't be removed from the index. */
export const ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi = {
  InternalError: "InternalError",
  InvalidRequest: "InvalidRequest",
} as const;
export type ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi =
  | (typeof ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi)[keyof typeof ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi]
  | (string & {});

export const errorCodeAwsKendraFrontendServiceFeaturedResultsSetApiSchema: EnumSchema<ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi> =
  s.enumOf<ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi>(
    ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi,
  );
