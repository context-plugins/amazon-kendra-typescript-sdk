import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the facet value. This is the same as the type defined for the index field when
 * it was created.
 */
export const DocumentAttributeValueType = {
  StringValue: "STRING_VALUE",
  StringListValue: "STRING_LIST_VALUE",
  LongValue: "LONG_VALUE",
  DateValue: "DATE_VALUE",
} as const;
export type DocumentAttributeValueType =
  | (typeof DocumentAttributeValueType)[keyof typeof DocumentAttributeValueType]
  | (string & {});

export const documentAttributeValueTypeSchema: EnumSchema<DocumentAttributeValueType> =
  s.enumOf<DocumentAttributeValueType>(DocumentAttributeValueType);
