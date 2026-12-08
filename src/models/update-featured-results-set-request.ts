import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featuredDocumentSchema, type FeaturedDocument } from "./featured-document.js";
import {
  statusUpdateFeaturedResultsSetRequestSchema,
  type StatusUpdateFeaturedResultsSetRequest,
} from "./status-update-featured-results-set-request.js";

export type UpdateFeaturedResultsSetRequest = {
  /** The identifier of the index used for featuring results. */
  indexId: string;
  /** The identifier of the set of featured results that you want to update. */
  featuredResultsSetId: string;
  /** A new name for the set of featured results. */
  featuredResultsSetName?: string;
  /** A new description for the set of featured results. */
  description?: string;
  /**
   * You can set the status to ACTIVE or INACTIVE. When the value is ACTIVE, featured results are
   * ready for use. You can still configure your settings before setting the status to ACTIVE. The
   * queries you specify for featured results must be unique per featured results set for each
   * index, whether the status is ACTIVE or INACTIVE.
   */
  status?: StatusUpdateFeaturedResultsSetRequest;
  /**
   * A list of queries for featuring results. For more information on the list of queries, see
   * FeaturedResultsSet.
   */
  queryTexts?: string[];
  /**
   * A list of document IDs for the documents you want to feature at the top of the search results
   * page. For more information on the list of featured documents, see FeaturedResultsSet.
   */
  featuredDocuments?: FeaturedDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFeaturedResultsSetRequestSchema: Schema<UpdateFeaturedResultsSetRequest> =
  s.object<UpdateFeaturedResultsSetRequest>(
    {
      indexId: s.string(),
      featuredResultsSetId: s.string(),
      featuredResultsSetName: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusUpdateFeaturedResultsSetRequestSchema)),
      queryTexts: s.optional(s.array(s.string())),
      featuredDocuments: s.optional(s.array(s.lazy(() => featuredDocumentSchema))),
      _keysMap: {
        indexId: "IndexId",
        featuredResultsSetId: "FeaturedResultsSetId",
        featuredResultsSetName: "FeaturedResultsSetName",
        description: "Description",
        status: "Status",
        queryTexts: "QueryTexts",
        featuredDocuments: "FeaturedDocuments",
      },
    },
    { additionalProperties: s.json() },
  );
