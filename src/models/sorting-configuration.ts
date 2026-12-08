import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type SortingConfiguration = {
  /**
   * The name of the document attribute used to sort the response. You can use any field that has
   * the Sortable flag set to true. You can also sort by any of the following built-in attributes:
   * _category _created_at _last_updated_at _version _view_count
   */
  documentAttributeKey: string;
  /**
   * The order that the results should be returned in. In case of ties, the relevance assigned to
   * the result by Amazon Kendra is used as the tie-breaker.
   */
  sortOrder: SortOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortingConfigurationSchema: Schema<SortingConfiguration> = s.object<SortingConfiguration>(
  {
    documentAttributeKey: s.string(),
    sortOrder: sortOrderSchema,
    _keysMap: {
      documentAttributeKey: "DocumentAttributeKey",
      sortOrder: "SortOrder",
    },
  },
  { additionalProperties: s.json() },
);
