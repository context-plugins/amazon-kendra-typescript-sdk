import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customDocumentEnrichmentConfigurationSchema,
  type CustomDocumentEnrichmentConfiguration,
} from "./custom-document-enrichment-configuration.js";
import { documentSchema, type Document } from "./document.js";

export type BatchPutDocumentRequest = {
  /**
   * The identifier of the index to add the documents to. You need to create the index first using
   * the CreateIndex API.
   */
  indexId: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket. For
   * more information, see IAM access roles for Amazon Kendra.
   */
  roleArn?: string;
  /**
   * One or more documents to add to the index. Documents have the following file size limits. 50 MB
   * total size for any file 5 MB extracted text for any file For more information, see Quotas.
   */
  documents: Document[];
  customDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutDocumentRequestSchema: Schema<BatchPutDocumentRequest> =
  s.object<BatchPutDocumentRequest>(
    {
      indexId: s.string(),
      roleArn: s.optional(s.string()),
      documents: s.array(s.lazy(() => documentSchema)),
      customDocumentEnrichmentConfiguration: s.optional(
        s.lazy(() => customDocumentEnrichmentConfigurationSchema),
      ),
      _keysMap: {
        indexId: "IndexId",
        roleArn: "RoleArn",
        documents: "Documents",
        customDocumentEnrichmentConfiguration: "CustomDocumentEnrichmentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
