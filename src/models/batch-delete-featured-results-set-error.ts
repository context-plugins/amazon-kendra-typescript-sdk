import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
  type ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi,
} from "./error-code-aws-kendra-frontend-service-featured-results-set-api.js";

export type BatchDeleteFeaturedResultsSetError = {
  /** The identifier of the set of featured results that couldn't be removed from the index. */
  id: string;
  /** The error code for why the set of featured results couldn't be removed from the index. */
  errorCode: ErrorCodeAwsKendraFrontendServiceFeaturedResultsSetApi;
  /** An explanation for why the set of featured results couldn't be removed from the index. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteFeaturedResultsSetErrorSchema: Schema<BatchDeleteFeaturedResultsSetError> =
  s.object<BatchDeleteFeaturedResultsSetError>(
    {
      id: s.string(),
      errorCode: errorCodeAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
      errorMessage: s.string(),
      _keysMap: {
        id: "Id",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
