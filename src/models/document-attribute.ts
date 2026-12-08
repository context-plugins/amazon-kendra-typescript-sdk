import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeValueSchema, type DocumentAttributeValue } from "./document-attribute-value.js";

export type DocumentAttribute = {
  /** The identifier for the attribute. */
  key: string;
  value: DocumentAttributeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAttributeSchema: Schema<DocumentAttribute> = s.object<DocumentAttribute>(
  {
    key: s.string(),
    value: documentAttributeValueSchema,
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
