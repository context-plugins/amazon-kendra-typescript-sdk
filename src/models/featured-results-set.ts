import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featuredDocumentSchema, type FeaturedDocument } from "./featured-document.js";
import {
  statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
  type StatusAwsKendraFrontendServiceFeaturedResultsSetApi,
} from "./status-aws-kendra-frontend-service-featured-results-set-api.js";

export type FeaturedResultsSet = {
  /** The identifier of the set of featured results. */
  featuredResultsSetId?: string;
  /** The name for the set of featured results. */
  featuredResultsSetName?: string;
  /** The description for the set of featured results. */
  description?: string;
  /**
   * The current status of the set of featured results. When the value is ACTIVE, featured results
   * are ready for use. You can still configure your settings before setting the status to ACTIVE.
   * You can set the status to ACTIVE or INACTIVE using the UpdateFeaturedResultsSet API. The
   * queries you specify for featured results must be unique per featured results set for each
   * index, whether the status is ACTIVE or INACTIVE.
   */
  status?: StatusAwsKendraFrontendServiceFeaturedResultsSetApi;
  /**
   * The list of queries for featuring results. Specific queries are mapped to specific documents
   * for featuring in the results. If a query contains an exact match, then one or more specific
   * documents are featured in the results. The exact match applies to the full query. For example,
   * if you only specify 'Kendra', queries such as 'How does kendra semantically rank results?' will
   * not render the featured results. Featured results are designed for specific queries, rather
   * than queries that are too broad in scope.
   */
  queryTexts?: string[];
  /**
   * The list of document IDs for the documents you want to feature at the top of the search results
   * page. You can use the Query API to search for specific documents with their document IDs
   * included in the result items, or you can use the console. You can add up to four featured
   * documents. You can request to increase this limit by contacting Support. Specific queries are
   * mapped to specific documents for featuring in the results. If a query contains an exact match,
   * then one or more specific documents are featured in the results. The exact match applies to the
   * full query. For example, if you only spe
   */
  featuredDocuments?: FeaturedDocument[];
  /** The Unix timestamp when the set of featured results was last updated. */
  lastUpdatedTimestamp?: number;
  /** The Unix timestamp when the set of featured results was created. */
  creationTimestamp?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuredResultsSetSchema: Schema<FeaturedResultsSet> = s.object<FeaturedResultsSet>(
  {
    featuredResultsSetId: s.optional(s.string()),
    featuredResultsSetName: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema)),
    queryTexts: s.optional(s.array(s.string())),
    featuredDocuments: s.optional(s.array(s.lazy(() => featuredDocumentSchema))),
    lastUpdatedTimestamp: s.optional(s.int()),
    creationTimestamp: s.optional(s.int()),
    _keysMap: {
      featuredResultsSetId: "FeaturedResultsSetId",
      featuredResultsSetName: "FeaturedResultsSetName",
      description: "Description",
      status: "Status",
      queryTexts: "QueryTexts",
      featuredDocuments: "FeaturedDocuments",
      lastUpdatedTimestamp: "LastUpdatedTimestamp",
      creationTimestamp: "CreationTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
