import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of error that caused the document to fail to be indexed. */
export const ErrorCodeBatchPutDocumentResponseFailedDocument = {
  InternalError: "InternalError",
  InvalidRequest: "InvalidRequest",
} as const;
export type ErrorCodeBatchPutDocumentResponseFailedDocument =
  | (typeof ErrorCodeBatchPutDocumentResponseFailedDocument)[keyof typeof ErrorCodeBatchPutDocumentResponseFailedDocument]
  | (string & {});

export const errorCodeBatchPutDocumentResponseFailedDocumentSchema: EnumSchema<ErrorCodeBatchPutDocumentResponseFailedDocument> =
  s.enumOf<ErrorCodeBatchPutDocumentResponseFailedDocument>(ErrorCodeBatchPutDocumentResponseFailedDocument);
