import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeValueSchema, type DocumentAttributeValue } from "./document-attribute-value.js";

export type DocumentAttributeTarget = {
  /**
   * The identifier of the target document attribute or metadata field. For example, 'Department'
   * could be an identifier for the target attribute or metadata field that includes the department
   * names associated with the documents.
   */
  targetDocumentAttributeKey?: string;
  /**
   * TRUE to delete the existing target value for your specified target attribute key. You cannot
   * create a target value and set this to TRUE. To create a target value
   * (TargetDocumentAttributeValue), set this to FALSE.
   */
  targetDocumentAttributeValueDeletion?: boolean;
  targetDocumentAttributeValue?: DocumentAttributeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAttributeTargetSchema: Schema<DocumentAttributeTarget> =
  s.object<DocumentAttributeTarget>(
    {
      targetDocumentAttributeKey: s.optional(s.string()),
      targetDocumentAttributeValueDeletion: s.optional(s.boolean()),
      targetDocumentAttributeValue: s.optional(s.lazy(() => documentAttributeValueSchema)),
      _keysMap: {
        targetDocumentAttributeKey: "TargetDocumentAttributeKey",
        targetDocumentAttributeValueDeletion: "TargetDocumentAttributeValueDeletion",
        targetDocumentAttributeValue: "TargetDocumentAttributeValue",
      },
    },
    { additionalProperties: s.json() },
  );
