import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchPutDocumentResponseFailedDocumentSchema,
  type ErrorCodeBatchPutDocumentResponseFailedDocument,
} from "./error-code-batch-put-document-response-failed-document.js";

export type BatchPutDocumentResponseFailedDocument = {
  /** The identifier of the document. */
  id?: string;
  /** The identifier of the data source connector that the failed document belongs to. */
  dataSourceId?: string;
  /** The type of error that caused the document to fail to be indexed. */
  errorCode?: ErrorCodeBatchPutDocumentResponseFailedDocument;
  /** A description of the reason why the document could not be indexed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutDocumentResponseFailedDocumentSchema: Schema<BatchPutDocumentResponseFailedDocument> =
  s.object<BatchPutDocumentResponseFailedDocument>(
    {
      id: s.optional(s.string()),
      dataSourceId: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeBatchPutDocumentResponseFailedDocumentSchema)),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        dataSourceId: "DataSourceId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
