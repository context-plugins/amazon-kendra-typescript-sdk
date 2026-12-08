import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalResultAttributeValueSchema,
  type AdditionalResultAttributeValue,
} from "./additional-result-attribute-value.js";

export type AdditionalResultAttribute = {
  /** The key that identifies the attribute. */
  key: string;
  /** The data type of the Value property. @default "TEXT_WITH_HIGHLIGHTS_VALUE" */
  valueType?: "TEXT_WITH_HIGHLIGHTS_VALUE";
  value: AdditionalResultAttributeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalResultAttributeSchema: Schema<AdditionalResultAttribute> =
  s.object<AdditionalResultAttribute>(
    {
      key: s.string(),
      valueType: s.defaulted(s.literal("TEXT_WITH_HIGHLIGHTS_VALUE"), "TEXT_WITH_HIGHLIGHTS_VALUE"),
      value: additionalResultAttributeValueSchema,
      _keysMap: {
        key: "Key",
        valueType: "ValueType",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
