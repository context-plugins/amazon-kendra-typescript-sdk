import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includedStateSchema, type IncludedState } from "./included-state.js";
import {
  salesforceCustomKnowledgeArticleTypeConfigurationSchema,
  type SalesforceCustomKnowledgeArticleTypeConfiguration,
} from "./salesforce-custom-knowledge-article-type-configuration.js";
import {
  salesforceStandardKnowledgeArticleTypeConfigurationSchema,
  type SalesforceStandardKnowledgeArticleTypeConfiguration,
} from "./salesforce-standard-knowledge-article-type-configuration.js";

export type SalesforceKnowledgeArticleConfiguration = {
  /**
   * Specifies the document states that should be included when Amazon Kendra indexes knowledge
   * articles. You must specify at least one state.
   */
  includedStates: IncludedState[];
  standardKnowledgeArticleTypeConfiguration?: SalesforceStandardKnowledgeArticleTypeConfiguration;
  /** Configuration information for custom Salesforce knowledge articles. */
  customKnowledgeArticleTypeConfigurations?: SalesforceCustomKnowledgeArticleTypeConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceKnowledgeArticleConfigurationSchema: Schema<SalesforceKnowledgeArticleConfiguration> =
  s.object<SalesforceKnowledgeArticleConfiguration>(
    {
      includedStates: s.array(s.lazy(() => includedStateSchema)),
      standardKnowledgeArticleTypeConfiguration: s.optional(
        s.lazy(() => salesforceStandardKnowledgeArticleTypeConfigurationSchema),
      ),
      customKnowledgeArticleTypeConfigurations: s.optional(
        s.array(s.lazy(() => salesforceCustomKnowledgeArticleTypeConfigurationSchema)),
      ),
      _keysMap: {
        includedStates: "IncludedStates",
        standardKnowledgeArticleTypeConfiguration: "StandardKnowledgeArticleTypeConfiguration",
        customKnowledgeArticleTypeConfigurations: "CustomKnowledgeArticleTypeConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
