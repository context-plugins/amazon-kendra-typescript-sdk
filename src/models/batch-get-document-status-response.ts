import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetDocumentStatusResponseErrorSchema,
  type BatchGetDocumentStatusResponseError,
} from "./batch-get-document-status-response-error.js";
import {
  statusAwsKendraFrontendServiceDocumentsApiSchema,
  type StatusAwsKendraFrontendServiceDocumentsApi,
} from "./status-aws-kendra-frontend-service-documents-api.js";

export type BatchGetDocumentStatusResponse = {
  /**
   * A list of documents that Amazon Kendra couldn't get the status for. The list includes the ID of
   * the document and the reason that the status couldn't be found.
   */
  errors?: BatchGetDocumentStatusResponseError[];
  /**
   * The status of documents. The status indicates if the document is waiting to be indexed, is in
   * the process of indexing, has completed indexing, or failed indexing. If a document failed
   * indexing, the status provides the reason why.
   */
  documentStatusList?: StatusAwsKendraFrontendServiceDocumentsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetDocumentStatusResponseSchema: Schema<BatchGetDocumentStatusResponse> =
  s.object<BatchGetDocumentStatusResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchGetDocumentStatusResponseErrorSchema))),
      documentStatusList: s.optional(s.array(s.lazy(() => statusAwsKendraFrontendServiceDocumentsApiSchema))),
      _keysMap: {
        errors: "Errors",
        documentStatusList: "DocumentStatusList",
      },
    },
    { additionalProperties: s.json() },
  );
