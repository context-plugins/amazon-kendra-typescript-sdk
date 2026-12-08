import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentStatusSchema, type DocumentStatus } from "./document-status.js";

export type StatusAwsKendraFrontendServiceDocumentsApi = {
  /** The identifier of the document. */
  documentId?: string;
  /**
   * The current status of a document. If the document was submitted for deletion, the status is
   * NOT_FOUND after the document is deleted.
   */
  documentStatus?: DocumentStatus;
  /** Indicates the source of the error. */
  failureCode?: string;
  /**
   * Provides detailed information about why the document couldn't be indexed. Use this information
   * to correct the error before you resubmit the document for indexing.
   */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusAwsKendraFrontendServiceDocumentsApiSchema: Schema<StatusAwsKendraFrontendServiceDocumentsApi> =
  s.object<StatusAwsKendraFrontendServiceDocumentsApi>(
    {
      documentId: s.optional(s.string()),
      documentStatus: s.optional(s.lazy(() => documentStatusSchema)),
      failureCode: s.optional(s.string()),
      failureReason: s.optional(s.string()),
      _keysMap: {
        documentId: "DocumentId",
        documentStatus: "DocumentStatus",
        failureCode: "FailureCode",
        failureReason: "FailureReason",
      },
    },
    { additionalProperties: s.json() },
  );
