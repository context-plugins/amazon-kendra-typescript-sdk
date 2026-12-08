import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hookConfigurationSchema, type HookConfiguration } from "./hook-configuration.js";
import {
  inlineCustomDocumentEnrichmentConfigurationSchema,
  type InlineCustomDocumentEnrichmentConfiguration,
} from "./inline-custom-document-enrichment-configuration.js";

export type CustomDocumentEnrichmentConfiguration = {
  /**
   * Configuration information to alter document attributes or metadata fields and content when
   * ingesting documents into Amazon Kendra.
   */
  inlineConfigurations?: InlineCustomDocumentEnrichmentConfiguration[];
  preExtractionHookConfiguration?: HookConfiguration;
  postExtractionHookConfiguration?: HookConfiguration;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to run
   * PreExtractionHookConfiguration and PostExtractionHookConfiguration for altering document
   * metadata and content during the document ingestion process. For more information, see an IAM
   * roles for Amazon Kendra.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDocumentEnrichmentConfigurationSchema: Schema<CustomDocumentEnrichmentConfiguration> =
  s.object<CustomDocumentEnrichmentConfiguration>(
    {
      inlineConfigurations: s.optional(
        s.array(s.lazy(() => inlineCustomDocumentEnrichmentConfigurationSchema)),
      ),
      preExtractionHookConfiguration: s.optional(s.lazy(() => hookConfigurationSchema)),
      postExtractionHookConfiguration: s.optional(s.lazy(() => hookConfigurationSchema)),
      roleArn: s.optional(s.string()),
      _keysMap: {
        inlineConfigurations: "InlineConfigurations",
        preExtractionHookConfiguration: "PreExtractionHookConfiguration",
        postExtractionHookConfiguration: "PostExtractionHookConfiguration",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
