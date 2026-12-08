import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentAttributeConditionSchema,
  type DocumentAttributeCondition,
} from "./document-attribute-condition.js";
import { documentAttributeTargetSchema, type DocumentAttributeTarget } from "./document-attribute-target.js";

export type InlineCustomDocumentEnrichmentConfiguration = {
  condition?: DocumentAttributeCondition;
  target?: DocumentAttributeTarget;
  /** TRUE to delete content if the condition used for the target attribute is met. */
  documentContentDeletion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineCustomDocumentEnrichmentConfigurationSchema: Schema<InlineCustomDocumentEnrichmentConfiguration> =
  s.object<InlineCustomDocumentEnrichmentConfiguration>(
    {
      condition: s.optional(s.lazy(() => documentAttributeConditionSchema)),
      target: s.optional(s.lazy(() => documentAttributeTargetSchema)),
      documentContentDeletion: s.optional(s.boolean()),
      _keysMap: {
        condition: "Condition",
        target: "Target",
        documentContentDeletion: "DocumentContentDeletion",
      },
    },
    { additionalProperties: s.json() },
  );
