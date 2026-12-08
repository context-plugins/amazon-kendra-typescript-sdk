import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeValueSchema, type DocumentAttributeValue } from "./document-attribute-value.js";
import { operatorSchema, type Operator } from "./operator.js";

export type DocumentAttributeCondition = {
  /**
   * The identifier of the document attribute used for the condition. For example, 'Source_URI'
   * could be an identifier for the attribute or metadata field that contains source URIs associated
   * with the documents. Amazon Kendra currently does not support _document_body as an attribute key
   * used for the condition.
   */
  conditionDocumentAttributeKey: string;
  /** The condition operator. For example, you can use 'Contains' to partially match a string. */
  operator: Operator;
  conditionOnValue?: DocumentAttributeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAttributeConditionSchema: Schema<DocumentAttributeCondition> =
  s.object<DocumentAttributeCondition>(
    {
      conditionDocumentAttributeKey: s.string(),
      operator: operatorSchema,
      conditionOnValue: s.optional(s.lazy(() => documentAttributeValueSchema)),
      _keysMap: {
        conditionDocumentAttributeKey: "ConditionDocumentAttributeKey",
        operator: "Operator",
        conditionOnValue: "ConditionOnValue",
      },
    },
    { additionalProperties: s.json() },
  );
