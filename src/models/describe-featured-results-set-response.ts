import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featuredDocumentMissingSchema, type FeaturedDocumentMissing } from "./featured-document-missing.js";
import {
  featuredDocumentWithMetadataSchema,
  type FeaturedDocumentWithMetadata,
} from "./featured-document-with-metadata.js";
import {
  statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
  type StatusAwsKendraFrontendServiceFeaturedResultsSetApi,
} from "./status-aws-kendra-frontend-service-featured-results-set-api.js";

export type DescribeFeaturedResultsSetResponse = {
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
   * The list of queries for featuring results. For more information on the list of queries, see
   * FeaturedResultsSet.
   */
  queryTexts?: string[];
  /**
   * The list of document IDs for the documents you want to feature with their metadata information.
   * For more information on the list of featured documents, see FeaturedResultsSet.
   */
  featuredDocumentsWithMetadata?: FeaturedDocumentWithMetadata[];
  /**
   * The list of document IDs that don't exist but you have specified as featured documents. Amazon
   * Kendra cannot feature these documents if they don't exist in the index. You can check the
   * status of a document and its ID or check for documents with status errors using the
   * BatchGetDocumentStatus API.
   */
  featuredDocumentsMissing?: FeaturedDocumentMissing[];
  /** The timestamp when the set of featured results was last updated. */
  lastUpdatedTimestamp?: number;
  /** The Unix timestamp when the set of the featured results was created. */
  creationTimestamp?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFeaturedResultsSetResponseSchema: Schema<DescribeFeaturedResultsSetResponse> =
  s.object<DescribeFeaturedResultsSetResponse>(
    {
      featuredResultsSetId: s.optional(s.string()),
      featuredResultsSetName: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema)),
      queryTexts: s.optional(s.array(s.string())),
      featuredDocumentsWithMetadata: s.optional(s.array(s.lazy(() => featuredDocumentWithMetadataSchema))),
      featuredDocumentsMissing: s.optional(s.array(s.lazy(() => featuredDocumentMissingSchema))),
      lastUpdatedTimestamp: s.optional(s.int()),
      creationTimestamp: s.optional(s.int()),
      _keysMap: {
        featuredResultsSetId: "FeaturedResultsSetId",
        featuredResultsSetName: "FeaturedResultsSetName",
        description: "Description",
        status: "Status",
        queryTexts: "QueryTexts",
        featuredDocumentsWithMetadata: "FeaturedDocumentsWithMetadata",
        featuredDocumentsMissing: "FeaturedDocumentsMissing",
        lastUpdatedTimestamp: "LastUpdatedTimestamp",
        creationTimestamp: "CreationTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
