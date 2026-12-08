import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAwsKendraFrontendServiceDocumentsApiSchema,
  type ErrorCodeAwsKendraFrontendServiceDocumentsApi,
} from "./error-code-aws-kendra-frontend-service-documents-api.js";

export type BatchDeleteDocumentResponseFailedDocument = {
  /** The identifier of the document that couldn't be removed from the index. */
  id?: string;
  /** The identifier of the data source connector that the document belongs to. */
  dataSourceId?: string;
  /** The error code for why the document couldn't be removed from the index. */
  errorCode?: ErrorCodeAwsKendraFrontendServiceDocumentsApi;
  /** An explanation for why the document couldn't be removed from the index. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDocumentResponseFailedDocumentSchema: Schema<BatchDeleteDocumentResponseFailedDocument> =
  s.object<BatchDeleteDocumentResponseFailedDocument>(
    {
      id: s.optional(s.string()),
      dataSourceId: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeAwsKendraFrontendServiceDocumentsApiSchema)),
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
