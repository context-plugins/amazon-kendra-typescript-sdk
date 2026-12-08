import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentAttributeValueCountPairSchema,
  type DocumentAttributeValueCountPair,
} from "./document-attribute-value-count-pair.js";
import {
  documentAttributeValueTypeSchema,
  type DocumentAttributeValueType,
} from "./document-attribute-value-type.js";

export type FacetResult = {
  /**
   * The key for the facet values. This is the same as the DocumentAttributeKey provided in the
   * query.
   */
  documentAttributeKey?: string;
  /**
   * The data type of the facet value. This is the same as the type defined for the index field when
   * it was created.
   */
  documentAttributeValueType?: DocumentAttributeValueType;
  /**
   * An array of key/value pairs, where the key is the value of the attribute and the count is the
   * number of documents that share the key value.
   */
  documentAttributeValueCountPairs?: DocumentAttributeValueCountPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const facetResultSchema: Schema<FacetResult> = s.object<FacetResult>(
  {
    documentAttributeKey: s.optional(s.string()),
    documentAttributeValueType: s.optional(s.lazy(() => documentAttributeValueTypeSchema)),
    documentAttributeValueCountPairs: s.optional(
      s.array(s.lazy(() => documentAttributeValueCountPairSchema)),
    ),
    _keysMap: {
      documentAttributeKey: "DocumentAttributeKey",
      documentAttributeValueType: "DocumentAttributeValueType",
      documentAttributeValueCountPairs: "DocumentAttributeValueCountPairs",
    },
  },
  { additionalProperties: s.json() },
);
