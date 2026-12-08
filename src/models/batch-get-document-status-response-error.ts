import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchGetDocumentStatusResponseErrorSchema,
  type ErrorCodeBatchGetDocumentStatusResponseError,
} from "./error-code-batch-get-document-status-response-error.js";

export type BatchGetDocumentStatusResponseError = {
  /** The identifier of the document whose status could not be retrieved. */
  documentId?: string;
  /** The identifier of the data source connector that the failed document belongs to. */
  dataSourceId?: string;
  /** Indicates the source of the error. */
  errorCode?: ErrorCodeBatchGetDocumentStatusResponseError;
  /**
   * States that the API could not get the status of a document. This could be because the request
   * is not valid or there is a system error.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetDocumentStatusResponseErrorSchema: Schema<BatchGetDocumentStatusResponseError> =
  s.object<BatchGetDocumentStatusResponseError>(
    {
      documentId: s.optional(s.string()),
      dataSourceId: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeBatchGetDocumentStatusResponseErrorSchema)),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        documentId: "DocumentId",
        dataSourceId: "DataSourceId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
