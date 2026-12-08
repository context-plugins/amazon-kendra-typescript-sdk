import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featuredDocumentSchema, type FeaturedDocument } from "./featured-document.js";
import {
  statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
  type StatusAwsKendraFrontendServiceFeaturedResultsSetApi,
} from "./status-aws-kendra-frontend-service-featured-results-set-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateFeaturedResultsSetRequest = {
  /** The identifier of the index that you want to use for featuring results. */
  indexId: string;
  /** A name for the set of featured results. */
  featuredResultsSetName: string;
  /** A description for the set of featured results. */
  description?: string;
  /**
   * A token that you provide to identify the request to create a set of featured results. Multiple
   * calls to the CreateFeaturedResultsSet API with the same client token will create only one
   * featured results set.
   */
  clientToken?: string;
  /**
   * The current status of the set of featured results. When the value is ACTIVE, featured results
   * are ready for use. You can still configure your settings before setting the status to ACTIVE.
   * You can set the status to ACTIVE or INACTIVE using the UpdateFeaturedResultsSet API. The
   * queries you specify for featured results must be unique per featured results set for each
   * index, whether the status is ACTIVE or INACTIVE.
   */
  status?: StatusAwsKendraFrontendServiceFeaturedResultsSetApi;
  /**
   * A list of queries for featuring results. For more information on the list of queries, see
   * FeaturedResultsSet.
   */
  queryTexts?: string[];
  /**
   * A list of document IDs for the documents you want to feature at the top of the search results
   * page. For more information on the list of documents, see FeaturedResultsSet.
   */
  featuredDocuments?: FeaturedDocument[];
  /**
   * A list of key-value pairs that identify or categorize the featured results set. You can also
   * use tags to help control access to the featured results set. Tag keys and values can consist of
   * Unicode letters, digits, white space, and any of the following symbols:_ . : / = + - \@.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFeaturedResultsSetRequestSchema: Schema<CreateFeaturedResultsSetRequest> =
  s.object<CreateFeaturedResultsSetRequest>(
    {
      indexId: s.string(),
      featuredResultsSetName: s.string(),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceFeaturedResultsSetApiSchema)),
      queryTexts: s.optional(s.array(s.string())),
      featuredDocuments: s.optional(s.array(s.lazy(() => featuredDocumentSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        indexId: "IndexId",
        featuredResultsSetName: "FeaturedResultsSetName",
        description: "Description",
        clientToken: "ClientToken",
        status: "Status",
        queryTexts: "QueryTexts",
        featuredDocuments: "FeaturedDocuments",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
