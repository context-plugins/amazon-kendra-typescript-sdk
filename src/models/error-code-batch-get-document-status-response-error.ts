import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the source of the error. */
export const ErrorCodeBatchGetDocumentStatusResponseError = {
  InternalError: "InternalError",
  InvalidRequest: "InvalidRequest",
} as const;
export type ErrorCodeBatchGetDocumentStatusResponseError =
  | (typeof ErrorCodeBatchGetDocumentStatusResponseError)[keyof typeof ErrorCodeBatchGetDocumentStatusResponseError]
  | (string & {});

export const errorCodeBatchGetDocumentStatusResponseErrorSchema: EnumSchema<ErrorCodeBatchGetDocumentStatusResponseError> =
  s.enumOf<ErrorCodeBatchGetDocumentStatusResponseError>(ErrorCodeBatchGetDocumentStatusResponseError);
