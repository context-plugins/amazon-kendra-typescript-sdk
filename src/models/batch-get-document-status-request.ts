import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentInfoSchema, type DocumentInfo } from "./document-info.js";

export type BatchGetDocumentStatusRequest = {
  /**
   * The identifier of the index to add documents to. The index ID is returned by the CreateIndex
   * API.
   */
  indexId: string;
  /**
   * A list of DocumentInfo objects that identify the documents for which to get the status. You
   * identify the documents by their document ID and optional attributes.
   */
  documentInfoList: DocumentInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetDocumentStatusRequestSchema: Schema<BatchGetDocumentStatusRequest> =
  s.object<BatchGetDocumentStatusRequest>(
    {
      indexId: s.string(),
      documentInfoList: s.array(s.lazy(() => documentInfoSchema)),
      _keysMap: {
        indexId: "IndexId",
        documentInfoList: "DocumentInfoList",
      },
    },
    { additionalProperties: s.json() },
  );
