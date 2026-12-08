import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentTypeSchema, type ContentType } from "./content-type.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";
import { hierarchicalPrincipalSchema, type HierarchicalPrincipal } from "./hierarchical-principal.js";
import { principalSchema, type Principal } from "./principal.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type Document = {
  /**
   * A identifier of the document in the index. Note, each document ID must be unique per index. You
   * cannot create a data source to index your documents with their unique IDs and then use the
   * BatchPutDocument API to index the same documents, or vice versa. You can delete a data source
   * and then use the BatchPutDocument API to index the same documents, or vice versa.
   */
  id: string;
  /** The title of the document. */
  title?: string;
  /**
   * The contents of the document. Documents passed to the Blob parameter must be base64 encoded.
   * Your code might not need to encode the document file bytes if you're using an Amazon Web
   * Services SDK to call Amazon Kendra APIs. If you are calling the Amazon Kendra endpoint directly
   * using REST, you must base64 encode the contents before sending.
   */
  blob?: string;
  s3Path?: S3Path;
  /**
   * Custom attributes to apply to the document. Use the custom attributes to provide additional
   * information for searching, to provide facets for refining searches, and to provide additional
   * information in the query response. For example, 'DataSourceId' and 'DataSourceSyncJobId' are
   * custom attributes that provide information on the synchronization of documents running on a
   * data source. Note, 'DataSourceSyncJobId' could be an optional custom attribute as Amazon Kendra
   * will use the ID of a running sync job.
   */
  attributes?: DocumentAttribute[];
  /**
   * Information on principals (users and/or groups) and which documents they should have access to.
   * This is useful for user context filtering, where search results are filtered based on the user
   * or their group access to documents.
   */
  accessControlList?: Principal[];
  /**
   * The list of principal lists that define the hierarchy for which documents users should have
   * access to.
   */
  hierarchicalAccessControlList?: HierarchicalPrincipal[];
  /**
   * The file type of the document in the Blob field. If you want to index snippets or subsets of
   * HTML documents instead of the entirety of the HTML documents, you must add the HTML start and
   * closing tags (content) around the content.
   */
  contentType?: ContentType;
  /** The identifier of the access control configuration that you want to apply to the document. */
  accessControlConfigurationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentSchema: Schema<Document> = s.object<Document>(
  {
    id: s.string(),
    title: s.optional(s.string()),
    blob: s.optional(s.string()),
    s3Path: s.optional(s.lazy(() => s3PathSchema)),
    attributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    accessControlList: s.optional(s.array(s.lazy(() => principalSchema))),
    hierarchicalAccessControlList: s.optional(s.array(s.lazy(() => hierarchicalPrincipalSchema))),
    contentType: s.optional(s.lazy(() => contentTypeSchema)),
    accessControlConfigurationId: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      title: "Title",
      blob: "Blob",
      s3Path: "S3Path",
      attributes: "Attributes",
      accessControlList: "AccessControlList",
      hierarchicalAccessControlList: "HierarchicalAccessControlList",
      contentType: "ContentType",
      accessControlConfigurationId: "AccessControlConfigurationId",
    },
  },
  { additionalProperties: s.json() },
);
