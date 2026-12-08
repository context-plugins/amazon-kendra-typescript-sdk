import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeFilterSchema, type AttributeFilter } from "./attribute-filter.js";
import {
  documentRelevanceConfigurationSchema,
  type DocumentRelevanceConfiguration,
} from "./document-relevance-configuration.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type RetrieveRequest = {
  /** The identifier of the index to retrieve relevant passages for the search. */
  indexId: string;
  /**
   * The input query text to retrieve relevant passages for the search. Amazon Kendra truncates
   * queries at 30 token words, which excludes punctuation and stop words. Truncation still applies
   * if you use Boolean or more advanced, complex queries. For example, Timeoff AND October AND
   * Category:HR is counted as 3 tokens: timeoff, october, hr. For more information, see Searching
   * with advanced query syntax in the Amazon Kendra Developer Guide.
   */
  queryText: string;
  attributeFilter?: AttributeFilter;
  /**
   * A list of document fields/attributes to include in the response. You can limit the response to
   * include certain document fields. By default, all document fields are included in the response.
   */
  requestedDocumentAttributes?: string[];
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
   * Retrieved relevant passages are returned in pages the size of the PageSize parameter. By
   * default, Amazon Kendra returns the first page of results. Use this parameter to get result
   * pages after the first one.
   */
  pageNumber?: number;
  /**
   * Sets the number of retrieved relevant passages that are returned in each page of results. The
   * default page size is 10. The maximum number of results returned is 100. If you ask for more
   * than 100 results, only 100 are returned.
   */
  pageSize?: number;
  userContext?: UserContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveRequestSchema: Schema<RetrieveRequest> = s.object<RetrieveRequest>(
  {
    indexId: s.string(),
    queryText: s.string(),
    attributeFilter: s.optional(s.lazy(() => attributeFilterSchema)),
    requestedDocumentAttributes: s.optional(s.array(s.string())),
    documentRelevanceOverrideConfigurations: s.optional(
      s.array(s.lazy(() => documentRelevanceConfigurationSchema)),
    ),
    pageNumber: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    userContext: s.optional(s.lazy(() => userContextSchema)),
    _keysMap: {
      indexId: "IndexId",
      queryText: "QueryText",
      attributeFilter: "AttributeFilter",
      requestedDocumentAttributes: "RequestedDocumentAttributes",
      documentRelevanceOverrideConfigurations: "DocumentRelevanceOverrideConfigurations",
      pageNumber: "PageNumber",
      pageSize: "PageSize",
      userContext: "UserContext",
    },
  },
  { additionalProperties: s.json() },
);
