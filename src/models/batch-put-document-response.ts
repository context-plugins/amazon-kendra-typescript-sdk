import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutDocumentResponseFailedDocumentSchema,
  type BatchPutDocumentResponseFailedDocument,
} from "./batch-put-document-response-failed-document.js";

export type BatchPutDocumentResponse = {
  /**
   * A list of documents that were not added to the index because the document failed a validation
   * check. Each document contains an error message that indicates why the document couldn't be
   * added to the index. If there was an error adding a document to an index the error is reported
   * in your Amazon Web Services CloudWatch log. For more information, see Monitoring Amazon Kendra
   * with Amazon CloudWatch logs.
   */
  failedDocuments?: BatchPutDocumentResponseFailedDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutDocumentResponseSchema: Schema<BatchPutDocumentResponse> =
  s.object<BatchPutDocumentResponse>(
    {
      failedDocuments: s.optional(s.array(s.lazy(() => batchPutDocumentResponseFailedDocumentSchema))),
      _keysMap: {
        failedDocuments: "FailedDocuments",
      },
    },
    { additionalProperties: s.json() },
  );
