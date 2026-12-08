import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Search = {
  /**
   * Indicates that the field can be used to create search facets, a count of results for each value
   * in the field. The default is false .
   */
  facetable?: boolean;
  /**
   * Determines whether the field is used in the search. If the Searchable field is true, you can
   * use relevance tuning to manually tune how Amazon Kendra weights the field in the search. The
   * default is true for string fields and false for number and date fields.
   */
  searchable?: boolean;
  /** Determines whether the field is returned in the query response. The default is true. */
  displayable?: boolean;
  /**
   * Determines whether the field can be used to sort the results of a query. If you specify sorting
   * on a field that does not have Sortable set to true, Amazon Kendra returns an exception. The
   * default is false.
   */
  sortable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSchema: Schema<Search> = s.object<Search>(
  {
    facetable: s.optional(s.boolean()),
    searchable: s.optional(s.boolean()),
    displayable: s.optional(s.boolean()),
    sortable: s.optional(s.boolean()),
    _keysMap: {
      facetable: "Facetable",
      searchable: "Searchable",
      displayable: "Displayable",
      sortable: "Sortable",
    },
  },
  { additionalProperties: s.json() },
);
