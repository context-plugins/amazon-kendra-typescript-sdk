import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteDocumentResponseFailedDocumentSchema,
  type BatchDeleteDocumentResponseFailedDocument,
} from "./batch-delete-document-response-failed-document.js";

export type BatchDeleteDocumentResponse = {
  /**
   * A list of documents that could not be removed from the index. Each entry contains an error
   * message that indicates why the document couldn't be removed from the index.
   */
  failedDocuments?: BatchDeleteDocumentResponseFailedDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDocumentResponseSchema: Schema<BatchDeleteDocumentResponse> =
  s.object<BatchDeleteDocumentResponse>(
    {
      failedDocuments: s.optional(s.array(s.lazy(() => batchDeleteDocumentResponseFailedDocumentSchema))),
      _keysMap: {
        failedDocuments: "FailedDocuments",
      },
    },
    { additionalProperties: s.json() },
  );
