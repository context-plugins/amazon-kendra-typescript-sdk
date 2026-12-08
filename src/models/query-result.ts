import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { facetResultSchema, type FacetResult } from "./facet-result.js";
import { featuredResultsItemSchema, type FeaturedResultsItem } from "./featured-results-item.js";
import { queryResultItemSchema, type QueryResultItem } from "./query-result-item.js";
import { spellCorrectedQuerySchema, type SpellCorrectedQuery } from "./spell-corrected-query.js";
import { warningSchema, type Warning } from "./warning.js";

export type QueryResult = {
  /**
   * The identifier for the search. You also use QueryId to identify the search when using the
   * SubmitFeedback API.
   */
  queryId?: string;
  /** The results of the search. */
  resultItems?: QueryResultItem[];
  /**
   * Contains the facet results. A FacetResult contains the counts for each field/attribute key that
   * was specified in the Facets input parameter.
   */
  facetResults?: FacetResult[];
  /**
   * The total number of items found by the search. However, you can only retrieve up to 100 items.
   * For example, if the search found 192 items, you can only retrieve the first 100 of the items.
   */
  totalNumberOfResults?: number;
  /**
   * A list of warning codes and their messages on problems with your query. Amazon Kendra currently
   * only supports one type of warning, which is a warning on invalid syntax used in the query. For
   * examples of invalid query syntax, see Searching with advanced query syntax.
   */
  warnings?: Warning[];
  /** A list of information related to suggested spell corrections for a query. */
  spellCorrectedQueries?: SpellCorrectedQuery[];
  /**
   * The list of featured result items. Featured results are displayed at the top of the search
   * results page, placed above all other results for certain queries. If there's an exact match of
   * a query, then certain documents are featured in the search results.
   */
  featuredResultsItems?: FeaturedResultsItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryResultSchema: Schema<QueryResult> = s.object<QueryResult>(
  {
    queryId: s.optional(s.string()),
    resultItems: s.optional(s.array(s.lazy(() => queryResultItemSchema))),
    facetResults: s.optional(s.array(s.lazy(() => facetResultSchema))),
    totalNumberOfResults: s.optional(s.int()),
    warnings: s.optional(s.array(s.lazy(() => warningSchema))),
    spellCorrectedQueries: s.optional(s.array(s.lazy(() => spellCorrectedQuerySchema))),
    featuredResultsItems: s.optional(s.array(s.lazy(() => featuredResultsItemSchema))),
    _keysMap: {
      queryId: "QueryId",
      resultItems: "ResultItems",
      facetResults: "FacetResults",
      totalNumberOfResults: "TotalNumberOfResults",
      warnings: "Warnings",
      spellCorrectedQueries: "SpellCorrectedQueries",
      featuredResultsItems: "FeaturedResultsItems",
    },
  },
  { additionalProperties: s.json() },
);
