import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for why the document couldn't be removed from the index. */
export const ErrorCodeAwsKendraFrontendServiceDocumentsApi = {
  InternalError: "InternalError",
  InvalidRequest: "InvalidRequest",
} as const;
export type ErrorCodeAwsKendraFrontendServiceDocumentsApi =
  | (typeof ErrorCodeAwsKendraFrontendServiceDocumentsApi)[keyof typeof ErrorCodeAwsKendraFrontendServiceDocumentsApi]
  | (string & {});

export const errorCodeAwsKendraFrontendServiceDocumentsApiSchema: EnumSchema<ErrorCodeAwsKendraFrontendServiceDocumentsApi> =
  s.enumOf<ErrorCodeAwsKendraFrontendServiceDocumentsApi>(ErrorCodeAwsKendraFrontendServiceDocumentsApi);
