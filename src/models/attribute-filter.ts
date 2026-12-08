import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";

export type AttributeFilter = {
  /** Performs a logical AND operation on all filters that you specify. */
  andAllFilters?: AttributeFilter[];
  /** Performs a logical OR operation on all filters that you specify. */
  orAllFilters?: AttributeFilter[];
  notFilter?: AttributeFilter;
  equalsTo?: DocumentAttribute;
  containsAll?: DocumentAttribute;
  containsAny?: DocumentAttribute;
  greaterThan?: DocumentAttribute;
  greaterThanOrEquals?: DocumentAttribute;
  lessThan?: DocumentAttribute;
  lessThanOrEquals?: DocumentAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeFilterSchema: Schema<AttributeFilter> = s.object<AttributeFilter>(
  {
    andAllFilters: s.optional(s.array(s.lazy(() => attributeFilterSchema))),
    orAllFilters: s.optional(s.array(s.lazy(() => attributeFilterSchema))),
    notFilter: s.optional(s.lazy(() => attributeFilterSchema)),
    equalsTo: s.optional(s.lazy(() => documentAttributeSchema)),
    containsAll: s.optional(s.lazy(() => documentAttributeSchema)),
    containsAny: s.optional(s.lazy(() => documentAttributeSchema)),
    greaterThan: s.optional(s.lazy(() => documentAttributeSchema)),
    greaterThanOrEquals: s.optional(s.lazy(() => documentAttributeSchema)),
    lessThan: s.optional(s.lazy(() => documentAttributeSchema)),
    lessThanOrEquals: s.optional(s.lazy(() => documentAttributeSchema)),
    _keysMap: {
      andAllFilters: "AndAllFilters",
      orAllFilters: "OrAllFilters",
      notFilter: "NotFilter",
      equalsTo: "EqualsTo",
      containsAll: "ContainsAll",
      containsAny: "ContainsAny",
      greaterThan: "GreaterThan",
      greaterThanOrEquals: "GreaterThanOrEquals",
      lessThan: "LessThan",
      lessThanOrEquals: "LessThanOrEquals",
    },
  },
  { additionalProperties: s.json() },
);
