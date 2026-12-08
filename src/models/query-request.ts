import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeFilterSchema, type AttributeFilter } from "./attribute-filter.js";
import { collapseConfigurationSchema, type CollapseConfiguration } from "./collapse-configuration.js";
import {
  documentRelevanceConfigurationSchema,
  type DocumentRelevanceConfiguration,
} from "./document-relevance-configuration.js";
import { facetSchema, type Facet } from "./facet.js";
import { queryResultTypeFilterSchema, type QueryResultTypeFilter } from "./query-result-type-filter.js";
import { sortingConfigurationSchema, type SortingConfiguration } from "./sorting-configuration.js";
import {
  spellCorrectionConfigurationSchema,
  type SpellCorrectionConfiguration,
} from "./spell-correction-configuration.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type QueryRequest = {
  /** The identifier of the index for the search. */
  indexId: string;
  /**
   * The input query text for the search. Amazon Kendra truncates queries at 30 token words, which
   * excludes punctuation and stop words. Truncation still applies if you use Boolean or more
   * advanced, complex queries. For example, Timeoff AND October AND Category:HR is counted as 3
   * tokens: timeoff, october, hr. For more information, see Searching with advanced query syntax in
   * the Amazon Kendra Developer Guide.
   */
  queryText?: string;
  attributeFilter?: AttributeFilter;
  /**
   * An array of documents fields/attributes for faceted search. Amazon Kendra returns a count for
   * each field key specified. This helps your users narrow their search.
   */
  facets?: Facet[];
  /**
   * An array of document fields/attributes to include in the response. You can limit the response
   * to include certain document fields. By default, all document attributes are included in the
   * response.
   */
  requestedDocumentAttributes?: string[];
  /**
   * Sets the type of query result or response. Only results for the specified type are returned.
   */
  queryResultTypeFilter?: QueryResultTypeFilter;
  /**
   * Overrides relevance tuning configurations of fields/attributes set at the index level. If you
   * use this API to override the relevance tuning configured at the index level, but there is no
   * relevance tuning configured at the index level, then Amazon Kendra does not apply any relevance
   * tuning. If there is relevance tuning configured for fields at the index level, and you use this
   * API to override only some of these fields, then for the fields you did not override, the
   * importance is set to 1.
   */
  documentRelevanceOverrideConfigurations?: DocumentRelevanceConfiguration[];
  /**
   * Query results are returned in pages the size of the PageSize parameter. By default, Amazon
   * Kendra returns the first page of results. Use this parameter to get result pages after the
   * first one.
   */
  pageNumber?: number;
  /**
   * Sets the number of results that are returned in each page of results. The default page size is
   * 10. The maximum number of results returned is 100. If you ask for more than 100 results, only
   * 100 are returned.
   */
  pageSize?: number;
  sortingConfiguration?: SortingConfiguration;
  /**
   * Provides configuration information to determine how the results of a query are sorted. You can
   * set upto 3 fields that Amazon Kendra should sort the results on, and specify whether the
   * results should be sorted in ascending or descending order. The sort field quota can be
   * increased. If you don't provide a sorting configuration, the results are sorted by the
   * relevance that Amazon Kendra determines for the result. In the case of ties in sorting the
   * results, the results are sorted by relevance.
   */
  sortingConfigurations?: SortingConfiguration[];
  userContext?: UserContext;
  /**
   * Provides an identifier for a specific user. The VisitorId should be a unique identifier, such
   * as a GUID. Don't use personally identifiable information, such as the user's email address, as
   * the VisitorId.
   */
  visitorId?: string;
  spellCorrectionConfiguration?: SpellCorrectionConfiguration;
  collapseConfiguration?: CollapseConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryRequestSchema: Schema<QueryRequest> = s.object<QueryRequest>(
  {
    indexId: s.string(),
    queryText: s.optional(s.string()),
    attributeFilter: s.optional(s.lazy(() => attributeFilterSchema)),
    facets: s.optional(s.array(s.lazy(() => facetSchema))),
    requestedDocumentAttributes: s.optional(s.array(s.string())),
    queryResultTypeFilter: s.optional(s.lazy(() => queryResultTypeFilterSchema)),
    documentRelevanceOverrideConfigurations: s.optional(
      s.array(s.lazy(() => documentRelevanceConfigurationSchema)),
    ),
    pageNumber: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    sortingConfiguration: s.optional(s.lazy(() => sortingConfigurationSchema)),
    sortingConfigurations: s.optional(s.array(s.lazy(() => sortingConfigurationSchema))),
    userContext: s.optional(s.lazy(() => userContextSchema)),
    visitorId: s.optional(s.string()),
    spellCorrectionConfiguration: s.optional(s.lazy(() => spellCorrectionConfigurationSchema)),
    collapseConfiguration: s.optional(s.lazy(() => collapseConfigurationSchema)),
    _keysMap: {
      indexId: "IndexId",
      queryText: "QueryText",
      attributeFilter: "AttributeFilter",
      facets: "Facets",
      requestedDocumentAttributes: "RequestedDocumentAttributes",
      queryResultTypeFilter: "QueryResultTypeFilter",
      documentRelevanceOverrideConfigurations: "DocumentRelevanceOverrideConfigurations",
      pageNumber: "PageNumber",
      pageSize: "PageSize",
      sortingConfiguration: "SortingConfiguration",
      sortingConfigurations: "SortingConfigurations",
      userContext: "UserContext",
      visitorId: "VisitorId",
      spellCorrectionConfiguration: "SpellCorrectionConfiguration",
      collapseConfiguration: "CollapseConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
